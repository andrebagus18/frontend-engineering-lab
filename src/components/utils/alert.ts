import Swal, { type SweetAlertIcon } from "sweetalert2";

type AlertProps = {
  icon: SweetAlertIcon;
  title: string;
  text: string;
  confirmButtonText?: string;
};

export const showAlert = ({
  icon,
  title,
  text,
  confirmButtonText,
}: AlertProps) => {
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonText,
    confirmButtonColor: "#6366f1",
  });
};
