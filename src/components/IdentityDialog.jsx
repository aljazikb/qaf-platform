import { useApp } from "../AppContext.js";
import { Button } from "./ui.jsx";

/** «تعديل الهوية»: company details are edited in one place, the account page. */
export default function EditIdentityButton() {
  const { navigate, tr } = useApp();
  return (
    <Button variant="ghost" onClick={() => navigate("account")}>
      {tr("تعديل الهوية", "Edit identity")}
    </Button>
  );
}
