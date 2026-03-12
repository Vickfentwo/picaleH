class Carga extends Phaser.Scene {

    constructor(){
        super("Carga");
    }

    preload(){

        // fondo de carga
        this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            this.scale.width,
            this.scale.height,
            0x222222
        );

        // texto
        let texto = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 50,
            "Cargando 0%",
            { fontSize: "30px", color: "#ffffff" }
        ).setOrigin(0.5);

        // barra fondo
        let barraFondo = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            400,
            30,
            0x555555
        );

        // barra progreso
        let barra = this.add.rectangle(
            this.scale.width / 2 - 200,
            this.scale.height / 2,
            0,
            30,
            0xffff00
        ).setOrigin(0, 0.5);

        // archivos a cargar
        this.load.image("estrella", "12.png"); //el nombre de mis archivos era 11,12,13 en vez de poner una L yo crei que era un numero :c
        this.load.image("Pizza", "13.png"); // aca esta escrito, como Pizza con P mayuscula y en el de condigo de Juego en la linea 39 esta escrito con minusculas, por eso no cargaba
        this.load.image("meme", "11.png");

        // progreso de carga
        this.load.on("progress", (valor) => {

            let porcentaje = parseInt(valor * 100);

            texto.setText("Cargando " + porcentaje + "%");

            barra.width = 400 * valor;

        });

    }

    create(){

        // esperar un poco antes de cambiar de escena
        this.time.delayedCall(1500, () => {

            this.scene.start("Inicio");

        });

    }

}