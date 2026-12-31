import {
  Children,
  cloneElement,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { ScrollFadeRow } from "@/components/ui/scroll-fade-row";
import { articleBodyCopy } from "@/content/insights";

/**
 * GFM tables: a focusable, labelled region that scrolls sideways inside the
 * article (never the page), with a fade on the clipped edge. Header cells
 * are column headers; the first cell of each body row becomes a row header.
 */

type Parent = ReactElement<{ children?: ReactNode }>;

/** The elements directly inside a node, without the line breaks MDX leaves. */
const elementsIn = (node: ReactNode) =>
  Children.toArray(node).filter((child): child is Parent => isValidElement(child));

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      isValidElement(child) ? textOf((child as Parent).props.children) : String(child),
    )
    .join("");

/** The first cell of each body row: what names this table among others. */
const rowNames = (table: ReactNode) =>
  elementsIn(table)
    .filter((part) => part.type === "tbody")
    .flatMap((body) => elementsIn(body.props.children))
    .map((row) => textOf(elementsIn(row.props.children)[0]).trim())
    .filter(Boolean);

export function MdxTable(props: ComponentProps<"table">) {
  return (
    <div className="mb-7 overflow-hidden rounded-card-sm border border-line">
      <ScrollFadeRow
        role="region"
        aria-label={articleBodyCopy.tableLabel(rowNames(props.children))}
        tabIndex={0}
      >
        <table
          className="w-full min-w-[560px] border-collapse text-left text-sm leading-[1.5]"
          {...props}
        />
      </ScrollFadeRow>
    </div>
  );
}

export function MdxThead(props: ComponentProps<"thead">) {
  return <thead className="bg-paper" {...props} />;
}

export function MdxTh({ style, ...props }: ComponentProps<"th">) {
  // The blank corner of a comparison table heads nothing, so it isn't a
  // header: screen readers would announce an empty one.
  if (Children.count(props.children) === 0) return <td className="px-4 py-3" />;
  return (
    <th
      scope="col"
      className="px-4 py-3 align-bottom font-semibold text-navy"
      style={style}
      {...props}
    />
  );
}

type MdxTdProps = ComponentProps<"td"> & { rowHeader?: boolean };

export function MdxTd({ rowHeader, style, ...props }: MdxTdProps) {
  if (rowHeader) {
    return (
      <th
        scope="row"
        className="px-4 py-3 align-top font-semibold text-navy"
        style={style}
        {...(props as ComponentProps<"th">)}
      />
    );
  }
  return <td className="px-4 py-3 align-top text-body" style={style} {...props} />;
}

/** Body rows: promote the first cell to a row header. */
export function MdxTr({ children, ...props }: ComponentProps<"tr">) {
  const items = Children.toArray(children);
  const firstCell = items.findIndex(isValidElement);
  const cells = items.map((child, index) =>
    index === firstCell && isValidElement(child) && child.type === MdxTd
      ? cloneElement(child as ReactElement<MdxTdProps>, { rowHeader: true })
      : child,
  );
  return (
    <tr className="border-t border-line-soft in-[thead]:border-t-0" {...props}>
      {cells}
    </tr>
  );
}
