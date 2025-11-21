// Restaurant - Creates and manages the restaurant environment
// Includes tables, kitchen, and layout

export class Restaurant {
    constructor(scene) {
        this.scene = scene;
        this.tables = [];
        this.kitchen = null;
        this.layout = null;
    }
    
    // Initializes the restaurant layout
    initialize() {
        console.log('Initializing restaurant environment');
        // Will create 3D models of tables, kitchen, etc.
    }
    
    // Adds a table to the restaurant
    addTable(id, position) {
        const table = {
            id: id,
            position: position,
            hasOrder: false,
            needsClearing: false
        };
        this.tables.push(table);
        return table;
    }
    
    // Gets table by ID
    getTable(id) {
        return this.tables.find(t => t.id === id);
    }
}

