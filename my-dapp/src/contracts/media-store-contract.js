import web3 from "../lib/web3";
import mediaStoreAbi from "./abi/mediaStoreAbi.json"

const contractAddress = '0x2279B7A0a67DB372996a5FaB50D91eAA73d2eBe6';
const mediaStoreContract = new web3.eth.Contract(mediaStoreAbi, contractAddress);

export default mediaStoreContract;