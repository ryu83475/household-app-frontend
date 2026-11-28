import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { Transaction } from "../types";
import { useMediaQuery, useTheme } from "@mui/material";
import { schema } from "../validations/schema";
import axios from "axios";

interface TransactionContextType {
  transactions: Transaction[];
  setTransactions: Dispatch<SetStateAction<Transaction[]>>;
  currentMonth: Date;
  setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>;
  isLoadingTransactions: boolean;
  setIsLoadingTransactions: Dispatch<SetStateAction<boolean>>;
  isMobile: boolean;
  onGetTransactions: () => Promise<void>;
  onSaveTransaction: (transaction: schema) => Promise<void>;
  onDeleteTransaction: (
    transactionIds: string | readonly string[],
  ) => Promise<void>;
  onUpdateTransaction: (
    transaction: schema,
    transactionId: string,
  ) => Promise<void>;
}

export const TransactionContext = createContext<
  TransactionContextType | undefined
>(undefined);

export const TransactionContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const API_URL = import.meta.env.VITE_API_URL;
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  // const [isLoading, setIsLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true);
  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  // 取引を取得する処理
  const handleGetTransaction = async () => {
    setIsLoadingTransactions(true);
    try {
      await axios
        .get<Transaction[]>(`${API_URL}/api/transactions/`)
        .then((res) => {
          setTransactions(res.data);
        })
        .then((res) => {
          return sleep(1000).then(() => res);
        })
        .finally(() => {
          setIsLoadingTransactions(false);
        });
    } catch (error) {
      console.error(error);
    }
  };

  // 取引を保存する処理
  const handleSaveTransaction = async (transaction: schema) => {
    const data = {
      // user: 1, headerに含まれるTokenからDRFが自動で推論
      type: transaction.type,
      date: transaction.date,
      amount: transaction.amount,
      content: transaction.content,
      category: transaction.category,
    };
    await axios
      .post<Transaction>(`${API_URL}/api/transactions/`, data) // headerには自動でTokenが入る
      .then((res) => {
        setTransactions((prevTransaction) => [...prevTransaction, res.data]);
      })
      .catch((error) => {
        console.error("error:", error);
        console.error("response:", error.response);
        console.error("data:", error.response?.data);
      });
  };

  const handleDeleteTransaction = async (
    transactionIds: string | readonly string[],
  ) => {
    const idsToDelete = Array.isArray(transactionIds)
      ? transactionIds
      : [transactionIds];
    for (const id of idsToDelete) {
      await axios.delete(`${API_URL}/api/transactions/${id}/`).then((res) => {
        setTransactions((prev) =>
          prev.filter((transaction) => transaction.id !== id),
        );
        // 以下3行でeditTask.idを初期化しないとcreateモードに入れない
        // if (editedTask.id === id) {
        // setEditedTask({ id: "", title: "" });
        // }
      });
    }
  };

  const handleUpdateTransaction = async (
    transaction: schema,
    editedTransactionId: string,
  ) => {
    const data = {
      // user: 1, headerに含まれるTokenからDRFが自動で推論
      type: transaction.type,
      date: transaction.date,
      amount: transaction.amount,
      content: transaction.content,
      category: transaction.category,
    };
    await axios
      .put<Transaction>(
        `${API_URL}/api/transactions/${editedTransactionId}/`,
        data,
      )
      .then((res) => {
        setTransactions((prevTransactions) =>
          prevTransactions.map((transaction) =>
            transaction.id === editedTransactionId ? res.data : transaction,
          ),
        );
      });
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        setTransactions,
        currentMonth,
        setCurrentMonth,
        isLoadingTransactions,
        setIsLoadingTransactions,
        isMobile,
        onGetTransactions: handleGetTransaction,
        onSaveTransaction: handleSaveTransaction,
        onDeleteTransaction: handleDeleteTransaction,
        onUpdateTransaction: handleUpdateTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactionContext = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error("グローバルなデータはプロバイダーの中で取得して下さい。");
  }
  return context;
};
