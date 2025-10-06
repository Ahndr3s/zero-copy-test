import { useEffect, useState } from "react";
import { useForm } from "../hooks/useForm";
import PropTypes from "prop-types";
import { useUserStore } from "../hooks/useUserStore";
import logo from "../../../assets/image.png";

// BANNER FORM FIELDS DEFINITION
const mainFormFields = (info) => ({
  isActive:
    mainFormFields.isActive === "1"
      ? info?.isActive || true
      : info?.isActive || false,
  userFirstName: info?.name?.first || "",
  userLastName: info?.name?.last || "",
  userAge: info?.age || "",
  userBalance: info?.balance || "0",
  userEyeColor: info?.eyeColor || "",
  userCompany: info?.company || "",
  userEmail: info?.email || "",
  userPassword: info?.password || "",
  userPhone: info?.phone || "",
  userAddress: info?.address || "",
});

export const MainForm = (props) => {
  // console.log(props.info);
  const [check, setcheck] = useState(false);
  let initialFields;
  const { startSavingUser } = useUserStore();

  initialFields = mainFormFields(props.info || {});

  const { formState, onInputChange, onSelectChange, setFormState } =
    useForm(initialFields);

  const handleCheck = () => {
    setcheck(!check);
  };

  // TRIGGERS startSaving REQUEST EITHER TO EDIT A USER
  const handleEditSubmit = async (e) => {
    e.preventDefault();

    let mainFormData = {
      guid: props.info.guid,
      isActive: formState.isActive,
      name: { first: formState.userFirstName, last: formState.userLastName },
      age: formState.userAge,
      balance: formState.userBalance,
      eyeColor: formState.userEyeColor,
      company: formState.userCompany,
      email: formState.userEmail,
      password: formState.userPassword,
      phone: formState.userPhone,
      address: formState.userAddress,
    };

    // console.log(mainFormData);
    startSavingUser(mainFormData);
  };

  // FILES FIELDS OF THE FORM WITH IT'S CORRESPONDING INFO
  useEffect(() => {
    const updatedMainFields = mainFormFields(props.info || {});
    setFormState(updatedMainFields);
  }, [props.info, setFormState]);

  return (
    <form className="simple-form" onSubmit={handleEditSubmit}>
      <img className="round-img" src={logo} alt="" />
      <div className="btn-row">
        <input
          className="serv-btn"
          type="button"
          value="Check"
          onClick={handleCheck}
        />
        <input className="serv-btn" type="submit" value="Edit" />
      </div>
      <div className="mainFormFields">
        <select
          name="isActive"
          id="status"
          className="form-sizes"
          onChange={onSelectChange}
          value={formState.isActive}
        >
          <option key={`opt1`} value={"1"}>
            Yes
          </option>
          <option key={`opt2`} value={"2"}>
            No
          </option>
        </select>
        <input
          className="txtbox-t3"
          type="text"
          name="userFirstName"
          placeholder="First Name"
          value={formState.userFirstName || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userLastName"
          placeholder="Last Name"
          value={formState.userLastName || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userAge"
          placeholder="Age"
          value={formState.userAge || ""}
          onChange={onInputChange}
        />
        {check && (
          <input
            className="txtbox-t3"
            type="text"
            name="userBalance"
            placeholder="Balance"
            value={formState.userBalance || ""}
            onChange={onInputChange}
          />
        )}
        <input
          className="txtbox-t3"
          type="text"
          name="userEyeColor"
          placeholder="Eyes color"
          value={formState.userEyeColor || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="Company"
          placeholder="userCompany"
          value={formState.userCompany || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userEmail"
          placeholder="Email"
          value={formState.userEmail || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userPassword"
          placeholder="Password"
          value={formState.userPassword || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userPhone"
          placeholder="Phone"
          value={formState.userPhone || ""}
          onChange={onInputChange}
        />
        <input
          className="txtbox-t3"
          type="text"
          name="userAddress"
          placeholder="Address"
          value={formState.userAddress || ""}
          onChange={onInputChange}
        />
      </div>
    </form>
  );
};

MainForm.propTypes = {
  formType: PropTypes.any,
  setloggedIn: PropTypes.any,
  close: PropTypes.any,
  info: PropTypes.any,
};
