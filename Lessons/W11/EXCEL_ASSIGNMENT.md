# Excel Assignment

**Who goes to MSU Texas?** Turn the percents on a web page into numbers of students, in a table and a chart that are easy to read.

## Before you start

Open the [MSU Facts page](https://msutexas.edu/about/quick-facts/). You'll use the numbers under **Enrollment** and **Diversity**. If the link doesn't work, search for "quick facts" on [msutexas.edu](https://msutexas.edu/).

Then open a blank Excel workbook. The [Excel lesson](./Excel/README.md) shows how to do each part.

## Set up the page

1. Create a header (**Insert**, **Text**, **Header & Footer**) with your name on the left, CMPS 1023 in the middle, and the current date on the right.
2. In cell A1, type `MSU Texas Diversity Statistics`.
3. In cell A3, type `Total Enrollment`.
4. In cell B3, enter the total enrollment from the web page.

## Enter the data

5. In row 5, enter the column headings: `Race` in A5, `Percent` in B5, and `Enrollment` in C5. Make them bold, centered, and larger. Make column A about 300 pixels wide.
6. Starting in cell A6, enter all nine groups from the web page, in the same order. Put the name in column A and the percent in column B. Include the **%** sign.
7. Adjust the columns and rows so that each name fits on one line, you can see all of the text and numbers, and the rows with data are the same height.

## Do the math

8. In cell C6, enter a formula that multiplies the percent in B6 by the total enrollment in B3. Use an absolute reference, `$B$3`. Then fill the formula down to C14.
9. Format column C so that no decimals show.
10. In cell A15, type `Total`. Make it bold and centered.
11. Use formulas in B15 and C15 to add up the percents and the enrollment. You should get about 100%, and about the number in B3. They may be a little off because of rounding.

## Make it easy to read

12. Select A1 to C1, and choose **Merge & Center**. Make the title bold and larger.
13. Use borders, shading, or other formatting to make the table look professional.
14. Select A6 to B14, and insert a 3D pie chart. Don't include the total.
15. Change the chart title to `MSU Diversity`. Put the chart below the table, and make sure they both fit on one page.

## Turn it in

16. Upload your workbook to D2L as an Excel file (`.xlsx`). Don't change it to a PDF or another format.

The due date is in D2L. Late work loses 5 points a day, and isn't accepted more than one week late.

**Check it first:**

- [ ] The totals make sense
- [ ] Every calculation is a formula. Press **Ctrl** and the **~** key to see them all
- [ ] There's no `#####`, and there are no errors
- [ ] Print preview shows the table and the chart on one page

## Grading rubric

| Requirement | Points |
| --- | ---: |
| Has the page header, title, and total enrollment (steps 1 to 4) | 10 |
| Has all nine groups and their percents, in separate columns (steps 5 and 6) | 15 |
| Uses a formula with `$B$3`, filled down to C14 (step 8) | 25 |
| Uses formulas for both totals (steps 10 and 11) | 15 |
| Is formatted so it's easy to read, with no decimals in column C (steps 7, 9, 12, and 13) | 15 |
| Has a 3D pie chart of the right cells, with the right title (steps 14 and 15) | 15 |
| Fits on one page, and is an Excel file (steps 15 and 16) | 5 |
| **Total** | **100** |
