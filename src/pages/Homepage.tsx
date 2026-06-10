import GlobalLayout from "../component/GlobalLayout";
import toast from "react-hot-toast";
export default function Homepage() {
  return (
    <GlobalLayout showNavigation={true} showLeaderBoard={true}>
      <div className="h-full w-full flex flex-col items-center justify-center">
        <button
          onClick={() => {
            toast.success("Hello");
          }}
        >
          click me
        </button>
      </div>
    </GlobalLayout>
  );
}
