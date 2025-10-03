import React from "react";
import { useState } from "react";
import Input from "../Inputs/Input";
// import EmojiPickerPopup from "../EmojiPickerPopup";

const AddIncomeForm = ({ onAddIncome }) => {
  const [income, setIncome] = useState({
    source: "",
    amount: "",
    date: "",
    icon: "",
  });
  const [errors, setErrors] = useState({});
  const handleChange = (key, value) => {
    setIncome({ ...income, [key]: value });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };
  const validate = () => {
    const next = {};
    if (!income.source.trim()) next.source = "Source is required";
    if (!income.amount || isNaN(income.amount) || Number(income.amount) <= 0)
      next.amount = "Enter a valid amount > 0";
    if (!income.date) next.date = "Date is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  return (
    <div className="space-y-4">
      {/* <EmojiPickerPopup
        icon={income.icon}
        onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
      /> */}
      <Input
        value={income.source}
        onChange={({ target }) => handleChange("source", target.value)}
        label="Income Source"
        placholder="Freelance, Salary, etc"
        name="income-source"
        error={errors.source}
        type="text"
      />
      <Input
        value={income.amount}
        onChange={({ target }) => handleChange("amount", target.value)}
        label="Amount"
        placholder=""
        name="income-amount"
        error={errors.amount}
        step="0.01"
        type="number"
      />
      <Input
        value={income.date}
        onChange={({ target }) => handleChange("date", target.value)}
        label="Date"
        placholder=""
        name="income-date"
        error={errors.date}
        max={new Date().toISOString().slice(0,10)}
        type="date"
      />
      <div className="flex justify-end mt-6">
        <button
          type="button"
          className="add-btn add-btn-fill"
          onClick={() => {
            if (!validate()) return;
            onAddIncome(income);
          }}
        >
          {" "}
          Add Income
        </button>
      </div>
    </div>
  );
};

export default AddIncomeForm;
