class Queue 
{
    constructor()
    {
        this.items = []
        this.front = 0;
    }

    enqueue(item) {
        this.items.push(item)
    }

    isEmpty()
    {
        return this.front = this.items.length
    }

    dequeue()
    {
        if(this.isEmpty()) return undefined;
        return this.items[this.front++]
    }

    size()
    {
        return this.items.length - this.front
    }
}