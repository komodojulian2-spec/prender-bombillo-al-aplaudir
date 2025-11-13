input.onSound(DetectedSound.Loud, function () {
    if (Estado == "Encendido") {
        pins.digitalWritePin(DigitalPin.P0, 1)
        Estado = "Apagado"
    } else {
        pins.digitalWritePin(DigitalPin.P0, 0)
        Estado = "Encendido"
    }
})
let Estado = ""
Estado = "Encendido"
basic.forever(function () {
	
})
