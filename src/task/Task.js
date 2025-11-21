// Task - Base class for different task types

export class Task {
    constructor(type, target, data = {}) {
        this.type = type; // 'DELIVERY', 'CLEARING', 'UNLOADING'
        this.target = target; // Table ID or location
        this.data = data; // Additional task data
        this.status = 'PENDING';
        this.createdAt = Date.now();
    }
    
    // Marks task as in progress
    start() {
        this.status = 'IN_PROGRESS';
    }
    
    // Marks task as completed
    complete() {
        this.status = 'COMPLETED';
    }
    
    // Marks task as failed
    fail() {
        this.status = 'FAILED';
    }
}

