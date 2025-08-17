import React from "react";

const GenderCheckbox = ({ onCheckboxChange, selectedGender }) => {
  return (
    <div className="flex gap-2  p-2">
      <div className="form-control">
        <label className={`label gap-2 cursor-pointer`}>
          <span className="label-text">Male</span>
          <input
            type="checkbox"
            checked={selectedGender === "male"}
            className="checkbox checkbox-info border-white "
            onChange={() => onCheckboxChange("male")}
          />
        </label>
      </div>
      <div className="form-control">
        <label className={`label gap-2 cursor-pointer`}>
          <span className="label-text">Female</span>
          <input
            type="checkbox"
            checked={selectedGender === "female"}
            className="checkbox checkbox-info border-white"
            onChange={() => onCheckboxChange("female")}
          />
        </label>
      </div>
      <div className="form-control">
        <label className={`label gap-2 cursor-pointer`}>
          <span className="label-text">Other</span>
          <input
            type="checkbox"
            checked={selectedGender === "other"}
            className="checkbox checkbox-info border-white"
            onChange={() => onCheckboxChange("other")}
          />
        </label>
      </div>
    </div>
  );
};

export default GenderCheckbox;
