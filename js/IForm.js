class IForm {
    render() {
        throw new Error("El método render() debe ser implementado");
    }
    
    setTitle(title) {
        throw new Error("El método setTitle() debe ser implementado");
    }
    
    addComponent(component) {
        throw new Error("El método addComponent() debe ser implementado");
    }
}