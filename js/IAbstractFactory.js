// Interfaz Abstract Factory
class IAbstractFactory {
    createButton() {
        throw new Error("El método createButton() debe ser implementado");
    }
    
    createForm() {
        throw new Error("El método createForm() debe ser implementado");
    }
    
    createLabel() {
        throw new Error("El método createLabel() debe ser implementado");
    }
    
    createInput() {
        throw new Error("El método createInput() debe ser implementado");
    }
}