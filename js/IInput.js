// Interfaz para Input
class IInput {
    render() {
        throw new Error("El método render() debe ser implementado");
    }
    
    setPlaceholder(placeholder) {
        throw new Error("El método setPlaceholder() debe ser implementado");
    }
    
    setType(type) {
        throw new Error("El método setType() debe ser implementado");
    }
    
    setId(id) {
        throw new Error("El método setId() debe ser implementado");
    }
}