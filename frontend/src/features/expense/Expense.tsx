import { useState } from "react";
import {
  useAddExpenseMutation,
  useDeleteExpenseMutation,
  useFetchExpenseDetailsQuery,
  type ExpenseRequestType,
} from "./expenseSlice";
import toast from "react-hot-toast";
import Spinner from "../../components/Spinner";
import Modal from "../../components/Modal";
import DeleteAlert from "../../components/expense/DeleteAlert";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import ExpenseOverview from "../../components/expense/ExpenseOverview";
import AddExpenseForm from "../../components/expense/AddExpenseForm";
import ExpenseList from "../../components/expense/ExpenseList";
import { API_PATHS, BASE_URL } from "../../utils/apiPaths";
import { useSelector } from "react-redux";
import { selectCurrentToken } from "../auth/authSlice";
import { t } from "i18next";

const Expense = () => {
  const [openAddExpenseModel, setOpenAddExpenseModel] =
    useState<boolean>(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState<{
    show: boolean;
    data: string | null;
  }>({ show: false, data: null });

  const {
    data: expenseData,
    isLoading,
    isSuccess,
    isError,
  } = useFetchExpenseDetailsQuery(1);

  const [addExpense, { isLoading: isAddExpenseLoading }] =
    useAddExpenseMutation();
  const [deleteExpense, { isLoading: isDeleteExpenseLoading }] =
    useDeleteExpenseMutation();

  const handleAddExpense = async (expense: ExpenseRequestType) => {
    const { amount, category, date } = expense;

    if (!category.trim()) {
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

    if (!isAddExpenseLoading) {
      await addExpense(expense);

      setOpenAddExpenseModel(false);
    }
  };

  const token = useSelector(selectCurrentToken);
  const handleDownloadExpenseDetails = async () => {
    try {
      const headers = new Headers();
      headers.append("Authorization", `Bearer ${token}`);

      const response = await toast.promise(
        fetch(`${BASE_URL}${API_PATHS.EXPENSE.DOWNLOAD_EXPENSE}`, {
          method: "GET",
          headers,
        }),
        {
          loading: "please wait...",
          success: "Expense excel downloaded successfully.",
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
      link.setAttribute("download", "expense_details.xlsx"); // or get from headers
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // alert(error.message || "Something went wrong while downloading");
    }
  };

  const handleDeleteExpense = async (id: string | null) => {
    if (!isDeleteExpenseLoading) {
      await deleteExpense(id!);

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
            <ExpenseOverview
              transactions={expenseData?.data || []}
              onAddExpense={() => setOpenAddExpenseModel(true)}
            />
          </div>
          {expenseData.data && expenseData.data.length ? (
            <ExpenseList
              transactions={expenseData?.data}
              onDelete={(id: string) =>
                setOpenDeleteAlert({ show: true, data: id })
              }
              onDownload={handleDownloadExpenseDetails}
            />
          ) : (
            <div className="w-full h-[300px] flex items-center justify-center text-3xl text-gray-300 font-medium">
              {t("no-expense-yet")}
            </div>
          )}
        </div>

        <Modal
          isOpen={openAddExpenseModel}
          onClose={() => setOpenAddExpenseModel(false)}
          title={t("add-expense")}
        >
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </Modal>

        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({ show: false, data: null })}
          title="Delete Expense"
        >
          <DeleteAlert
            content={t("delete-expense-alert")}
            onDelete={() => handleDeleteExpense(openDeleteAlert.data)}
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
    <DashboardLayout activeMenu={"expense"}>
      <div className="my-5 mx-auto">{content}</div>
    </DashboardLayout>
  );
};

export default Expense;
