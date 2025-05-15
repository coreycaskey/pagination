import { type FallbackProps } from "react-error-boundary";

interface ErrorFallbackProps extends FallbackProps {}

export const ErrorFallback = ({ error }: ErrorFallbackProps) => {
  return <p>{error.message}</p>;
};
