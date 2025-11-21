// TaskQueue - Manages task prioritization
// Priority: Delivery → Clearing → Unloading

export class TaskQueue {
    constructor() {
        this.queue = [];
        this.priority = {
            DELIVERY: 1,
            CLEARING: 2,
            UNLOADING: 3
        };
    }
    
    // Adds a task to the queue with proper priority
    addTask(task) {
        this.queue.push(task);
        this.queue.sort((a, b) => {
            return this.priority[a.type] - this.priority[b.type];
        });
        console.log('Task added:', task);
    }
    
    // Gets the next task to execute
    getNextTask() {
        return this.queue.shift() || null;
    }
    
    // Gets current queue length
    getLength() {
        return this.queue.length;
    }
    
    // Clears all tasks
    clear() {
        this.queue = [];
    }
}

