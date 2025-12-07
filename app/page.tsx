import Link from "next/link";

const page = () => {
  return (
    <div className="main-page">
      <div className="bg-mask">
        <div className="main-page-elements">
          <h1 className="">Build a self care routine suitable for you</h1>
          <p>
            Take out test to get a personalised self care routine based on your
            needs.
          </p>
          <Link href={"/quiz/1"} className="main-page-button">
            Start the quiz
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
