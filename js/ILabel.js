// Interfaz para Label
class ILabel {
    render() {
        throw new Error("El método render() debe ser implementado");
    }
    
    setText(text) {
        throw new Error("El método setText() debe ser implementado");
    }
    
    setFor(forId) {
        throw new Error("El método setFor() debe ser implementado");
    }
}