// Table - Individual table object in the restaurant

export class Table {
    constructor(id, position) {
        this.id = id;
        this.position = position;
        this.hasOrder = false;
        this.needsClearing = false;
        this.plates = [];
    }
    
    // Places an order at this table
    placeOrder() {
        this.hasOrder = true;
        console.log(`Table ${this.id} placed an order`);
    }
    
    // Marks table as needing clearing
    markForClearing() {
        this.needsClearing = true;
        console.log(`Table ${this.id} needs clearing`);
    }
    
    // Adds a plate to the table
    addPlate(plate) {
        this.plates.push(plate);
    }
    
    // Removes a plate from the table
    removePlate() {
        return this.plates.pop();
    }
}

