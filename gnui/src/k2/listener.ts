interface Listener {
    onSelect(id: string);
    onTranslate(x: number, y: number, z:number);
}

export {Listener}