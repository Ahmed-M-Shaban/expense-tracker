import { useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import IncomeOverview from "../../components/income/IncomeOverview";
import {
  useAddIncomeMutation,
  useDeleteIncomeMutation,
  useFetchIncomeDetailsQuery,
  type IncomeRequestType,
} from "./incomeSlice";
import Modal from "../../components/Modal";
import AddIncomeForm from "../../components/income/AddIncomeForm";
import toast from "react-hot-toast";
import IncomeList from "../../components/income/IncomeList";
import DeleteAlert from "../../components/income/DeleteAlert";
import Spinner from "../../components/Spinner";
import { useSelector } from "react-redux";
import { selectCurrentToken } from "../auth/authSlice";
import { API_PATHS, BASE_URL } from "../../utils/apiPaths";
import { t } from "i18next";

const Income = () => {
  const [openAddIncomeModel, setOpenAddIncomeModel] = useState<boolean>(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState<{
    show: boolean;
    data: string | null;
  }>({ show: false, data: null });

  const {
    data: incomeData,
    isLoading,
    isSuccess,
    isError,
  } = useFetchIncomeDetailsQuery(1);

  const [addIncome, { isLoading: isAddIncomeLoading }] = useAddIncomeMutation();
  const [deleteIncome, { isLoading: isDeleteIncomeLoading }] =
    useDeleteIncomeMutation();

  const handleAddIncome = async (income: IncomeRequestType) => {
    const { amount, source, date } = income;

    if (!source.trim()) {
      toast.error("Source is required.");
      return;
    }

    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      toast.error("Amount should be a vaild number greater than 0.");
      return;
    }

    if (!date) {
      toast.error("Date is required.");
      return;
    }

    // if (!icon) {
    //   toast.error("Icon is required.");
    //   return;
    // }

    if (!isAddIncomeLoading) {
      await addIncome(income);

      setOpenAddIncomeModel(false);
    }
  };

  const token = useSelector(selectCurrentToken);
  const handleDownloadIncomeDetails = async () => {
    try {
      const headers = new Headers();
      headers.append("Authorization", `Bearer ${token}`);

      const response = await toast.promise(
        fetch(`${BASE_URL}${API_PATHS.INCOME.DOWNLOAD_INCOME}`, {
          method: "GET",
          headers,
        }),
        {
          loading: "please wait...",
          success: "Income excel downloaded successfully.",
          error: (err) => {
            return (
              err.error?.data?.message ||
              "something went wrong, please try again."
            );
          },
        }
      );

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "income_details.xlsx"); // or get from headers
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // alert(error.message || "Something went wrong while downloading");
    }
  };

  const handleDeleteIncome = async (id: string | null) => {
    if (!isDeleteIncomeLoading) {
      await deleteIncome(id!);

      setOpenDeleteAlert({ show: false, data: null });
    }
  };

  let content;

  if (isLoading) {
    content = (
      <div className="w-full h-[calc(100vh-102px)] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  } else if (isSuccess) {
    content = (
      <>
        <div className="grid grid-col-1 gap-6">
          <div className="">
            <IncomeOverview
              transactions={incomeData?.data || []}
              onAddIncome={() => setOpenAddIncomeModel(true)}
            />
          </div>

          {incomeData.data && incomeData.data.length ? (
            <IncomeList
              transactions={incomeData?.data}
              onDelete={(id: string) =>
                setOpenDeleteAlert({ show: true, data: id })
              }
              onDownload={handleDownloadIncomeDetails}
            />
          ) : (
            <div className="w-full h-[300px] flex items-center justify-center text-3xl text-gray-300 font-medium">
              {t("no-income-yet")}
            </div>
          )}
        </div>

        <Modal
          isOpen={openAddIncomeModel}
          onClose={() => setOpenAddIncomeModel(false)}
          title={t("add-income")}
        >
          <AddIncomeForm onAddIncome={handleAddIncome} />
        </Modal>

        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({ show: false, data: null })}
          title={t("delete-income")}
        >
          <DeleteAlert
            content={t("delete-alert")}
            onDelete={() => handleDeleteIncome(openDeleteAlert.data)}
          />
        </Modal>
      </>
    );
  } else if (isError) {
    content = (
      <div className="flex items-center justify-center">
        {t("something-wrong")}
      </div>
    );
  } else {
    content = (
      <div className="flex items-center justify-center">
        {t("something-wrong")}
      </div>
    );
  }

  return (
    <DashboardLayout activeMenu={"income"}>
      <div className="my-5 mx-auto">{content}</div>
    </DashboardLayout>
  );
};

export default Income;
