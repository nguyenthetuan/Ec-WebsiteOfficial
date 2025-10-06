import { Bars } from "react-loader-spinner";

interface Props {
  className?: string;
  height?: number;
  width?: number;
}

const Loading: React.FC<Props> = ({
  className = "",
  height = 60,
  width = 80,
}) => {
  return (
    <Bars
      height={height}
      width={width}
      color="#fff"
      ariaLabel="bars-loading"
      wrapperClass={className}
      visible={true}
    />
  );
};

export default Loading;
