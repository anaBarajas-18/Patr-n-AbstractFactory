// Factory para estilo Neobrutalismo
class NeobrutalismoFactory extends IAbstractFactory {
    createButton() {
        const button = new Button();
        button.className = "btn btn-primary neobrutalismo-btn";
        return button;
    }
    
    createForm() {
        const form = new Form();
        form.className = "col-6 mx-auto neobrutalismo-form";
        return form;
    }
    
    createLabel() {
        const label = new Label();
        label.className = "form-label neobrutalismo-label";
        return label;
    }
    
    createInput() {
        const input = new Input();
        input.className = "form-control neobrutalismo-input";
        return input;
    }
}