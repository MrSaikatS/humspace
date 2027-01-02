"use client";

import ErrorMessage from "@/components/Layout/ErrorMessage";
import type { ErrorInfo } from "next/error";

const ErrorPage = ({ retry }: ErrorInfo) => <ErrorMessage retry={retry} />;

export default ErrorPage;
