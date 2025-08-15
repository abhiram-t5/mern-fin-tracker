import DashboardLayout from "../../components/Layouts/DashboardLayout";
import { useEffect, useState } from "react";
import IncomeOverview from "../../components/Income/IncomeOverview";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATH } from "../../utils/apiPaths";
import Modal from "../../components/Modal";
import AddIncomeForm from "../../components/Income/AddIncomeForm";
import toast from "react-hot-toast";
import IncomeList from "../../components/Income/IncomeList";
import DeleteAlert from "../../components/DeleteAlert";
import { useUserAuth } from "../../hooks/useUserAuth";

const Income = () => {
  useUserAuth();
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });
  const [openAddIncome, setOpenAddIncome] = useState(false);

  // get All Income data details
  const fetchIncomeDetails = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await axiosInstance.get(
        `${API_PATH.INCOME.GET_ALL_INCOME}`
      );

      if (response.data) {
        setIncomeData(response.data.income);
      }
    } catch (err) {
      console.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // handle add Income
  const handleAddIncome = async (income) => {
    const { source, amount, date, icon } = income;

    // validation checks
    if (!source.trim()) {
      toast.error("Source not required");
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount should be a valid number greater than 0");
      return;
    }
    if (!date) {
      toast.error("Date is required");
      return;
    }
    try {
      await axiosInstance.post(API_PATH.INCOME.ADD_INCOME, {
        source,
        amount,
        date,
        icon,
      });
      setOpenAddIncome(false);
      toast.success("Income added successfully ");
      fetchIncomeDetails();
    } catch (err) {
      console.log(
        "Error in adding Income, try again",
        err.response?.data?.message || err.message
      );
    }
  };

  // delete Income
  const deleteIncome = async (id) => {
    try {
      await axiosInstance.delete(API_PATH.INCOME.DELETE_INCOME(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Income details successfully deleted");
      fetchIncomeDetails();
    } catch (err) {
      console.error("Error in deleting Income, try again", err);
    }
  };

  //Handle Download income
  const handleDownloadIncomeDetails = async () => {
    try {
      const respone = await axiosInstance.get(API_PATH.INCOME.DOWNLOAD_INCOME, {
        responseType: "blob",
      });
      //createUrl for the blob
      const url = window.URL.createObjectURL(new Blob([respone.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "income_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the income details", error);
      toast.error(
        "Failed to download the income details. Please Try again later!"
      );
    }
  };

  useEffect(() => {
    fetchIncomeDetails();

    return () => {};
  }, []);
  
  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <IncomeOverview
              transaction={incomeData}
              onAddIncome={() => setOpenAddIncome(true)}
            />
            <IncomeList
              transaction={incomeData}
              onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })}
              onDownload={handleDownloadIncomeDetails}
            />
          </div>
        </div>
        <Modal
          isOpen={openAddIncome}
          isClose={() => setOpenAddIncome(false)}
          title="Add Income"
        >
          <AddIncomeForm onAddIncome={handleAddIncome} />
        </Modal>
        <Modal
          isOpen={openDeleteAlert.show}
          isClose={() => setOpenDeleteAlert({ show: false, data: null })}
          title="Delete Inocme"
        >
          <DeleteAlert
            content="Are you sure you want to delete this income datails?"
            onDelete={() => deleteIncome(openDeleteAlert.data)}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Income;
