import UpArrow from "../assets/up-arrow.svg";

const ChatForm = () => {
  return (
    <>
      <form
        action=""
        className="md:w-1/2 py-6 md:mx-0 relative left-6  w-full flex "
      >
        <input
          type="text"
          className="w-full h-13 bg-white text-cyan-500 border-2 rounded-3xl font-medium p-3"
          placeholder="Ask me anything"
          required
        />
        <button className="relative right-12.5  md:w-13 w-14  flex items-center justify-center rounded-3xl h-13 bg-cyan-500 hover:cursor-pointer">
          {" "}
          <img src={UpArrow} alt="Send icon" className="w-5" />
        </button>
      </form>
    </>
  );
};
export { ChatForm };
