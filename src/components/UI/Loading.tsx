"use client";

import { Bars } from "react-loader-spinner";

interface Props {
  className?: string;
  height?: number;
  width?: number;
  color?: string;
}

const Loading: React.FC<Props> = ({
  className = "",
  height = 60,
  width = 80,
  color = "#fff",
}) => {
  return (
    <Bars
      height={height}
      width={width}
      color={color}
      ariaLabel="bars-loading"
      wrapperClass={className}
      visible={true}
    />
  );
};

export default Loading;
