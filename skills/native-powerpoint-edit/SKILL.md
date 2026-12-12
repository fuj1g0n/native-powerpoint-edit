---
name: native-powerpoint-edit
description: Guides reading and editing Microsoft PowerPoint presentations through Windows desktop PowerPoint COM automation. Use for local, SharePoint, or OneDrive PowerPoint files on Windows.
---

# Native PowerPoint read and edit

Automate Windows desktop Microsoft PowerPoint directly through COM (`PowerPoint.Application`) from PowerShell. Call the native object model directly without a wrapper script.

## Prerequisites

- Windows with desktop Microsoft PowerPoint in an interactive user session. Microsoft does not support unattended or server-side Office automation.
- Local paths, SharePoint URLs, or OneDrive URLs that desktop PowerPoint can open.
- Block: Windows desktop PowerPoint COM is unavailable when cloud authentication, IRM protection, or native rendering is needed. Report the constraint and end without substituting file parsers.

## COM vs alternatives

- Use COM for SharePoint or OneDrive decks, IRM or DRM protected files, live edits alongside open windows, complex theme preservation, true text bounds (`TextFrame2.TextRange.Bound*`), and native slide rendering (`Slide.Export`).
- Avoid COM when another path is faster or lossless:
  - Fast read-only text scans across unencrypted local decks: read OOXML ZIP parts directly.
  - Lossless cross-dimension slide transfer: COM auto-scales across differing slide dimensions; edit OOXML directly and verify rendering with COM.
  - Cloud upload verification: `AutoSaveOn` does not prove SharePoint sync; verify via Microsoft Graph or SharePoint metadata.
  - Image cropping or generation: prepare images with image tools first, then insert via `Shapes.AddPicture`.

## Representative COM operations

- Open, save, export: `Presentations.Open(FileName, ReadOnly, Untitled, WithWindow)`, `Save`, `SaveAs`, `SaveCopyAs2`, `Slide.Export(path, "PNG", width, height)`, `ExportAsFixedFormat` (PDF or XPS).
- Read, measure: `PageSetup.SlideWidth`, `SlideHeight`, `Slide.SlideID`, `CustomLayout.Name`, `SlideShowTransition.Hidden`, `Shapes` (recursive `GroupItems`, `HasTable`, `HasChart`, `HasSmartArt`, `Left`, `Top`, `Width`, `Height`), `TextFrame.TextRange`, `TextFrame2.TextRange.Bound*`, `NotesPage`, `Comments`.
- Edit, navigate: `Slides.Add`, `AddSlide`, `Duplicate`, `MoveTo`, `Delete`, `Shapes.AddShape`, `AddTextbox`, `AddTable`, `AddPicture`, `Fill`, `Line`, `TextRange` (`Text`, `Characters`, `Words`, `Sentences`, `Lines`, `Paragraphs`, `Runs`, `Find`, `Replace`, `InsertBefore`, `InsertAfter`, `Font`, `ParagraphFormat`), `Table.Cell(row, col)`, `Comments.Add`, `ActiveWindow.View.GotoSlide(index)`.

## Specification lookup

- Online: [PowerPoint VBA Object Model](https://learn.microsoft.com/en-us/office/vba/api/overview/powerpoint/object-model) and [PowerPoint Enumerations](https://learn.microsoft.com/en-us/office/vba/api/powerpoint%28enumerations%29).
- Local: inspect `MSPPT.OLB` or run `Get-Member` on live COM objects for the installed Office build.

## Pitfalls and visual verification

- 255-character limit (`0x80048240`): before `Presentations.Open`, keep one `sourcedoc` parameter and prefix `/:p:/r` on `.../_layouts/15/Doc.aspx` URLs, strip query and fragment from `/:p:/` links (including `onedrive.cloud.microsoft`), and UTF-8 percent-decode non-ASCII segments on long direct file URLs.
- Batch multi-slide work in one open session on large decks.
- Plain `Slides.Paste` drops source themes; preserve source formatting and verify geometry when slide sizes differ.
- For `ReadOnlyRecommended` files you intend to update, open with `Untitled = -1` and save via `SaveCopyAs2`. Report Protected View (`Zone.Identifier`) blocks rather than bypassing security.
- `WithWindow = 0` supports local and OneDrive reads, edits, `TextFrame2.TextRange.Bound*`, `SaveCopyAs2`, and `Slide.Export` without showing a window; only window-dependent calls such as `ActiveWindow.View.GotoSlide(index)` require `WithWindow = -1`.
- `Slide.Comments` exposes legacy comments only; Microsoft 365 modern comments are not exposed via COM and return `Count = 0`.
- Without Interop assemblies in PowerShell, `MsoTriState` uses `-1` (`msoTrue`) and `0` (`msoFalse`), and `ColorFormat.RGB` uses BGR integer order (`R + G * 256 + B * 65536`).
- COM exit code 0 proves parameter acceptance, not visual correctness. After edits, export modified slides with `Slide.Export` at an explicit pixel width, inspect the PNGs for clipping, overlap, wrapping, and contrast, then fix and re-export.

## Invariants

- Retain pre-open `Presentation` RCWs across `Open()`, compare `IUnknown` identities (`Marshal.GetIUnknownForObject`), and release every returned `IntPtr` with `Marshal.Release`, because early RCW release lets COM reuse proxy addresses and unreleased `IUnknown` pointers keep `POWERPNT.EXE` alive.
- Close only presentations you newly opened and do not call `Application.Quit()`, because PowerPoint is a single-instance desktop server that may hold unrelated work.
- Refuse to overwrite an already-open deck with unsaved user edits (`Saved -eq 0` while `AutoSaveOn` is false) unless approved, because mutating or saving can discard user changes.
- Re-read current slide indices before each edit turn on live shared decks, because manual edits shift indices.
- Set UTF-8 console output (`[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)`) and release COM references in `finally` with `Marshal.ReleaseComObject`, because Windows PowerShell defaults corrupt non-ASCII output and leaked RCWs hold file locks.
- Ask the user for the target path or URL when none is given, because guessing an open window risks touching the wrong deck.

## Done when

- Reads: requested data or slide PNGs are returned via PowerPoint COM without mutating or closing user-owned windows, or the exact COM error is reported.
- Edits: target slides are updated and saved (or left open unsaved if requested), modified slides are verified via `Slide.Export` PNGs, and newly acquired COM references are released.
