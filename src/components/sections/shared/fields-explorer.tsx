import { Reveal } from "@/components/motion/reveal";
import { ChoicePanel } from "@/components/patterns/choice-panel";
import { ApplyForFieldLink } from "@/components/sections/careers/apply-for-field-link";
import { CtaLink } from "@/components/ui/cta-link";
import { talentFields } from "@/content/shared/talent-fields";

type FieldsExplorerProps = {
  label: string;
  action: { label: string; href: string };
  /** Careers: the action also tells the application which field was open. */
  prefillApplication?: boolean;
};

/** The eight fields and the roles in each (Talent Solutions and Careers). */
export function FieldsExplorer({ label, action, prefillApplication }: FieldsExplorerProps) {
  return (
    <Reveal delay={0.1}>
      <ChoicePanel
        label={label}
        choices={talentFields.map((field) => field.title)}
        panels={talentFields.map((field) => (
          <div key={field.title}>
            <field.icon aria-hidden="true" size={48} weight="duotone" className="text-navy" />
            <h3 className="mt-4.5 text-[28px] text-navy md:text-[34px]">{field.title}</h3>
            <p className="mt-2.5">{field.text}</p>
            <ul className="mt-5.5 gap-x-7 min-[360px]:columns-2">
              {field.roles.map((role) => (
                <li
                  key={role}
                  className="break-inside-avoid border-b border-line-sand py-2.5 font-medium text-navy"
                >
                  {role}
                </li>
              ))}
            </ul>
          </div>
        ))}
        footer={
          <div className="mt-7.5 flex">
            {prefillApplication ? <ApplyForFieldLink {...action} /> : <CtaLink {...action} />}
          </div>
        }
      />
    </Reveal>
  );
}
