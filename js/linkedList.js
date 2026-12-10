class Node 
{
    constructor(data,next=null)
    {
        this.data = data
        this.next = next
    }
}

const node1 = new Node(10)
const node2 = new Node(20);
const node3 = new Node(30);

node1.next = node2;
node2.next = node3;
node3.next = null;

function traverseLinkedList(node)
{
    while(node)
    {
        console.log(node.data)
        node = node.next
    }
}
