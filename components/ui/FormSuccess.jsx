import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { cn } from "@/lib/cn";

/*
  Message shown in place of a form after it was sent (styles/forms.css):
  a title, a text and optional buttons (children). It is a live region,
  so screen readers read it out.

  Usage:
    <FormSuccess title="Request received!" text="Thanks, Ann. ...">
      <Button variant="outline">Submit another request</Button>
    </FormSuccess>
*/
export default function FormSuccess({ title, text, className, children }) {
  return (
    <div className={cn("form-success neu-inset", className)} role="status">
      <span className="icon-well neu-raised-sm">
        <Icon name="check" size={22} motion="draw" />
      </span>
      <h3 className="heading-4">{title}</h3>
      <Text>{text}</Text>
      {children}
    </div>
  );
}
