
class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();

        // Dummy nodes
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);

        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    // Remove a node from the linked list
    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    // Insert node immediately after head
    insertAtFront(node) {
        node.next = this.head.next;
        node.prev = this.head;

        this.head.next.prev = node;
        this.head.next = node;
    }

    // Move an existing node to the front
    moveToFront(node) {
        this.remove(node);
        this.insertAtFront(node);
    }

    get(key) {
        if (!this.map.has(key)) {
            return -1;
        }

        const node = this.map.get(key);

        // Mark as recently used
        this.moveToFront(node);

        return node.value;
    }

    put(key, value) {
        // If key already exists
        if (this.map.has(key)) {
            const node = this.map.get(key);
            node.value = value;
            this.moveToFront(node);
            return;
        }

        // Create new node
        const node = new Node(key, value);

        this.map.set(key, node);
        this.insertAtFront(node);

        // Remove LRU node if capacity exceeded
        if (this.map.size > this.capacity) {
            const lruNode = this.tail.prev;

            this.remove(lruNode);
            this.map.delete(lruNode.key);
        }
    }
}
