import {StateGraph,MessagesAnnotation,START,END} from "@langchain/langgraph";
import {HumanMessage,AIMessage,BaseMessage} from "@langchain/core/messages";


// first i have to create a greet node like hello or hi 

const greetNode=async(state:typeof MessagesAnnotation.State) :Promise<Partial<typeof MessagesAnnotation.State>>=>{

    console.log("Node is working and , current message length: ",state.messages.length);




    return {
        messages:[new AIMessage("Hello! , I am you langgraph node")],
    }

}


const graph=new StateGraph(MessagesAnnotation)
.addNode("greet",greetNode)
.addEdge(START,"greet")
.addEdge("greet",END);

const app=graph.compile();


const main=async() : Promise<void> =>{
    const result=await app.invoke({
        messages:[new HumanMessage("Hi !")],
    })

    console.log("\n Final state messages: ");

    result.messages.forEach((msg: BaseMessage)=>{
        console.log(`${msg.getType()}:${msg.content}`);
    })
}

 main();