import { ChatForm } from "./components/chatform";

function App() {
  return (
    <section className="flex flex-col w-full h-screen bg-black text-cyan-500">
      {/* <div className=" flex flex-1 items-center justify-center text-center">
        <p className="text-4xl font-bold">What would you like me to do?</p>
      </div> */}
      <div className=" flex flex-1 w-full flex-col gap-5 md:p-25 p-5">
        <div className=" w-fit bg-white h-fit p-4 rounded-xl flex self-start rounded-bl-sm max-w-xs">
          Bot hello
        </div>
        <div className="w-fit bg-white h-fit p-4 rounded-xl flex self-end rounded-br-sm max-w-xs">
          Hello
        </div>
      </div>
      <div className="flex justify-center">
        <ChatForm />
      </div>
      <footer>&copy; By eni_enny</footer>
    </section>
  );
}

export default App;
