import Alert from "../UI/Alert";

type Severity = "success" | "info" | "warning" | "error";

interface Props {
  open: boolean;
  message: string;
  severity: Severity;
}

export default function Notify({ open, message, severity }: Props) {
  return (
    <div
      className={`${
        open ? "fixed" : "hidden"
      } top-20 left-1/2 -translate-x-1/2 z-999999`}
    >
      <Alert closable={false} severity={severity}>
        <p className="font-bold">{message}</p>
      </Alert>
    </div>
  );
}
