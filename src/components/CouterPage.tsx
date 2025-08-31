import { increment, decrement, reset } from "@/store/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";

const CouterPage = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen w-full bg-blue-500 flex justify-center items-center">
      <div className="bg-amber-400 rounded-2xl h-[100px] w-[300px] flex flex-col">
        <div className="flex justify-around items-center mt-2">
          <button
            className=" bg-white rounded-2xl px-[15px] py-[10px]"
            onClick={() => dispatch(decrement())}
          >
            減少
          </button>
          <span>{count}</span>
          <button
            className=" bg-white rounded-2xl px-[15px] py-[10px]"
            onClick={() => dispatch(increment())}
          >
            增加
          </button>
        </div>

        <div className=" flex justify-center items-center mb-1">
          <button
            className=" bg-white rounded-2xl px-[10px] py-[8px]"
            onClick={() => dispatch(reset())}
          >
            歸0
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouterPage;
<div>sdsds</div>;
