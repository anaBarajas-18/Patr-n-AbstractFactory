class IButton {
    render() {
        throw new Error("El método render() debe ser implementado");
    }
    
    setText(text) {
        throw new Error("El método setText() debe ser implementado");
    }
    
    setType(type) {
        throw new Error("El método setType() debe ser implementado");
    }
}