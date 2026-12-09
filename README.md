# Neglect digital test

Open the [tool menu](index.html) to run a digital assessment, score paper forms or combine patient results in Excel. The assessments open in their own full page to preserve the test area. Use the browser Back button to return to the menu after exporting your results.

| Tool | Input | Output |
| --- | --- | --- |
| [Star cancellation](star-cancellation.html) | On-screen cancellation strokes | CSV results, test image and stroke pattern |
| [Line bisection](line-bisection.html) | On-screen midpoint marks | CSV results and a pattern image |
| [Score paper forms](paper-line-bisection.html) | One or more photos of the standard form, optionally a previous paper workbook | Patient summary and individual line measurements |
| [Merge digital results](merge-digital-results.html) | Master patient list (.xlsx) and digital exports (.csv or .xlsx) | Master workbook with digital result columns |
| [Merge by patient ID](merge-by-patient-id.html) | Master workbook and paper results workbook (.xlsx) | One row per study ID, with optional priority columns |

## Prepare the workbooks

Start the master list with **Patient ID**, **Patient Name** and **Age** in row 1. Use the same study ID for the same person in the paper workbook. Digital CSV filenames begin with a generated file code. That code identifies an export and must not be used as the study ID.

| English field or sheet | Earlier Turkish label | Where it is needed |
| --- | --- | --- |
| Patient ID | Hasta No, Numara | Required in both workbooks for the final ID merge. PatientID and Number are also accepted. |
| Patient Name | Hasta | Required for both merges. Enter the full name in one cell in the master and paper summary. |
| Age | Yaş | Required master column for matching individual digital exports. Use the same age as the test record. |
| Patient Summary | Hasta özeti | Required paper worksheet for the ID merge. One row per participant. |
| Lines | Çizgiler | Paper detail sheet with one row per printed line. Retain it when appending forms. |
| File, Length (cm), Status | Dosya, Uzunluk (cm), Durum | Source photograph, template length and review outcome in paper results. |
| Mean signed deviation (%), Mean absolute deviation (%) | Yönlü ortalama (%), Mutlak ortalama (%) | Average directional displacement and average magnitude of displacement. |
| Standard deviation (percentage points) | Standart sapma (yüzde puanı) | Sample standard deviation of signed deviations. |
| Measured, Blank, Unmeasurable | Ölçülen, Boş, Ölçülemedi | Counts and percentages for the scored lines. |
| Right, Left, Centre | Sağ, Sol, Merkez | Counts and percentages among measured scored lines. |

### Example

Suppose the master row contains `P017 | Alex Example | 62` under `Patient ID | Patient Name | Age`. The English digital CSV records Name = Alex, Surname = Example and Age = 62. The digital merger uses these values to find the master row. When reviewing the paper photograph, enter **P017** in **Patient ID**. The final merger uses P017 to place both sets of results on one row, even if the spelling on the photograph differs.

## Digital assessments

Both tests open in English and retain their Turkish and German language options. In Star Cancellation, review the target and distractor settings and time limit, run the task, then export the CSV. In Line Bisection, check the line count and display calibration before starting. The supplied version starts at 10 lines. Set it to 20 for a 20-line digital session. Keep the CSV if you plan to use the digital results merger.

The spreadsheet and photo tools process their input files locally. The digital Line Bisection test also retains its separate, optional **Save Results** action. It sends an email-derived participant identifier, age, stroke status, display dimensions and summary measures to the configured endpoint at `lbt-api.sdswat93.workers.dev/api/results`. Downloading the CSV is a separate action. GitHub Pages serves the files and does not provide that external service.

## Merge digital results into the master

1. Select the master workbook. The tool searches the first 20 populated rows of each sheet for the patient name and age headers. For a workbook that will also be used in the ID merger, put headers in row 1.
2. Select the individual test exports together. An Excel test export should contain the original CSV-style layout on its first worksheet. The tool reads the participant and test fields from the file and can also read a filename shaped like `12345678_alex_example_62.csv`.
3. Review the matches. Automatic matching requires matching age and a sufficiently distinctive name. You can assign an uncertain file manually or leave it skipped. A previously filled patient/test group is protected. If two files target the same patient and test, skip the unwanted file before exporting.
4. Download the workbook. New columns are grouped under **Line Bisection** and **Star Cancellation**. Use this file as the master for the next batch. Unmatched files add no results.

## Score paper forms

1. Select one photograph per form. To append new patients, also select a previous paper results workbook. The patient name starts with the filename and can be edited. Enter the study ID if available. An empty ID can be filled in the summary sheet before the final merge.
2. Review the orientation. The printed heading identifies line 1. If needed, choose the edge containing the heading in the original photograph to rotate and analyse that form again. Check each endpoint and pen intersection, particularly near folds and shadows. Mark an untouched line **Blank** and an unreadable line **Unmeasurable**.
3. Approve each form in turn. The download includes approved forms only. The paper append workflow skips duplicate patient names after normalization, so check names before approving. Patients sharing a name or repeat visits need separate handling before using this append workflow.
4. Download `paper_linebisection_test_results.xlsx`. A new workbook has English sheet and field names. Appending to an older workbook keeps the existing sheets and aligns recognized Turkish headers to the new fields.

The form has 20 lines. From the printed heading, their lengths in cm are 14, 20, 10, 12, 14, 20, 16, 10, 18, 16, 14, 18, 12, 20, 12, 14, 10, 16, 18 and 14. All lines appear in the detail sheet. Only **lines 2–19** contribute to the summary.

Signed deviation (%) is 100 × signed distance from the midpoint along the line ÷ half the line length. Right is positive and left is negative. Completion percentages use 18 as the denominator. Direction percentages use the number of measured lines among those 18. Blank or unmeasurable lines are excluded from means. Sample standard deviation uses n − 1 and requires two measured lines. Decimal measurements display to two places. The endpoint and intersection estimates depend on photograph quality and reviewer corrections.

## Final merge and column order

Select the master workbook and the paper workbook. The ID merger reads headers in the first worksheet row and looks for the named **Patient Summary** sheet in the paper workbook. Fill the ID for every populated patient row. Duplicate IDs within a source and conflicting ID aliases on a row must be resolved. Digit-only IDs compare without leading zeros, so 0017 and 17 match. A prefixed ID such as P017 is compared as text.

Column A is **Patient ID**, shared across both sources. Column B is **Patient Name**, taken from the master when available. Choose additional fields in the order you want from column C. With no selections, master fields come first, followed by paper fields prefixed with **Paper test**. Known tool headers are translated. Custom research columns retain their supplied labels.

The merged sheet includes IDs appearing in either workbook. Cells from an absent source remain empty. Save as `patient_id_merged.xlsx` using the download button. Other worksheets are carried over, and the merged sheet contains the stored cell values. Recalculate and save formula cells in Excel first if they have no stored result.

## Publish on GitHub Pages

Extract the ZIP and upload its contents together to the repository root, including **index.html** and **workbook-fields.js**. Publish that folder with GitHub Pages. No build command or package installation is required. The menu uses relative links and works under a repository subpath. Previously shared tool links redirect to the corresponding pages.
