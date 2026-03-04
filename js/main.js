// Variable global para la fábrica actual
let currentFactory = null;

// Función para cambiar el tema
function changeTheme(theme) {
    // Cambiar hoja de estilos
    document.getElementById('theme-stylesheet').href = `css/${theme}.css`;
    
    // Crear fábrica correspondiente
    switch(theme) {
        case 'neobrutalismo':
            currentFactory = new NeobrutalismoFactory();
            break;
        case 'glassmorphism':
            currentFactory = new GlassmorphismFactory();
            break;
        case 'darktech':
            currentFactory = new DarktechFactory();
            break;
        case 'minimalist':
            currentFactory = new MinimalistFactory();
            break;
        default:
            currentFactory = new NeobrutalismoFactory();
    }
    
    // Crear formulario con la fábrica seleccionada
    createFormWithFactory(currentFactory);
}

// Función para crear formulario usando Abstract Factory
function createFormWithFactory(factory) {
    // Crear formulario
    const form = factory.createForm();
    const factoryName = factory.constructor.name.replace('Factory', '');
    form.setTitle(`Formulario ${factoryName}`);
    
    // Crear componentes del formulario en el orden correcto
    const components = [];
    
    // Campo Nombre
    const nombreLabel = factory.createLabel();
    nombreLabel.setText(`${factoryName === 'Neobrutalismo' ? 'NOMBRE:' : 'Nombre:'}`).setFor("nombre");
    components.push(nombreLabel);
    
    const nombreInput = factory.createInput();
    nombreInput.setId("nombre").setPlaceholder("Ingresa tu nombre");
    components.push(nombreInput);
    
    // Campo Email
    const emailLabel = factory.createLabel();
    emailLabel.setText(`${factoryName === 'Neobrutalismo' ? 'EMAIL:' : 'Email:'}`).setFor("email");
    components.push(emailLabel);
    
    const emailInput = factory.createInput();
    emailInput.setId("email").setType("email").setPlaceholder("Ingresa tu email");
    components.push(emailInput);
    
    // Campo Contraseña
    const passwordLabel = factory.createLabel();
    passwordLabel.setText(`${factoryName === 'Neobrutalismo' ? 'CONTRASEÑA:' : 'Contraseña:'}`).setFor("password");
    components.push(passwordLabel);
    
    const passwordInput = factory.createInput();
    passwordInput.setId("password").setType("password").setPlaceholder("Ingresa tu contraseña");
    components.push(passwordInput);
    
    // Botón Enviar
    const submitButton = factory.createButton();
    submitButton.setText(`${factoryName === 'Neobrutalismo' ? 'ENVIAR' : 'Enviar'}`).setType("submit");
    components.push(submitButton);
    
    // Agregar todos los componentes al formulario
    components.forEach(component => {
        form.addComponent(component);
    });
    
    // Renderizar formulario
    const container = document.getElementById('form-container');
    container.innerHTML = '';
    container.appendChild(form.render());
    
    // Agregar evento al botón submit
    const formElement = container.querySelector('form');
    if (formElement) {
        formElement.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Formulario enviado!');
        });
    }
}

// Inicializar con tema por defecto
window.onload = () => {
    changeTheme('neobrutalismo');
};