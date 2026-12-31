import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { MdxTable, MdxTd, MdxTh, MdxThead, MdxTr } from "./mdx-table";

/** A table as MDX builds it, with line breaks between the elements. */
const table = (rows: string[]) =>
  renderToStaticMarkup(
    <MdxTable>
      <MdxThead>
        <MdxTr>
          <MdxTh />
          <MdxTh>Zapier</MdxTh>
        </MdxTr>
      </MdxThead>
      {"\n"}
      <tbody>
        {rows.map((row) => (
          <MdxTr key={row}>
            {"\n"}
            <MdxTd>
              <strong>{row}</strong>
            </MdxTd>
            {"\n"}
            <MdxTd>1</MdxTd>
          </MdxTr>
        ))}
      </tbody>
    </MdxTable>,
  );

describe("MdxTable", () => {
  it("is named after its rows, so two tables in one article differ", () => {
    expect(table(["One enquiry", "200 enquiries"])).toContain(
      'aria-label="Scrollable table: One enquiry, 200 enquiries"',
    );
  });

  it("keeps a plain name when it has no body rows", () => {
    expect(table([])).toContain('aria-label="Scrollable table"');
  });
});
