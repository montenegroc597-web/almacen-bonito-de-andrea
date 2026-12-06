/*
 * Catálogo de Almacén Bonito de Andrea
 * ------------------------------------
 * Para actualizar la tienda, edita solo este archivo.
 *  - price: precio en COP como número (sin puntos). Usa null para mostrar "Consultar".
 *  - imgs:  máximo 2 fotos por producto, dentro de la carpeta img/.
 *  - soldOut: true para mostrarlo como "Agotado" y desactivar el botón.
 *  - code:  código de la hoja de Andrea (PROD-XXX) cuando exista.
 */
window.WHATSAPP_NUMBER = '573114966970';

window.CATALOG = {
  navidad: [
    { id: 'n1', tag: 'Galletas', name: 'Maletín Golden Danish · Mapa', desc: 'Galletas danesas de mantequilla en una lata tipo maletín ilustrada con un mapa de Europa. Después del dulce, queda de recuerdo.', price: 65000, imgs: ['maletin-golden-danish-mapa-1.jpg', 'maletin-golden-danish-mapa-2.jpg'] },
    { id: 'n2', tag: 'Galletas', name: 'Maletín Golden Danish · Vintage', desc: 'La misma lata maletín en tono café vintage, llena de galletas surtidas organizadas en capas. Un regalo clásico.', price: 65000, imgs: ['maletin-golden-danish-vintage-1.jpg', 'maletin-golden-danish-vintage-2.jpg'] },
    { id: 'n7', code: 'PROD-021', tag: 'Galletas', name: 'Latas Golden Danish 4 oz', desc: 'Latas redondas de 4 onzas con galletas danesas de mantequilla y tapas ilustradas. Perfectas para dar varias o completar un detalle.', price: 13000, imgs: ['latas-golden-danish-4oz.jpg'] },
    { id: 'n8', tag: 'Novedad', name: 'Lata Reloj Navideño D’Hora', desc: 'Lata en forma de reloj navideño con galletas y chocolates D’Hora. Después de abrirla, queda como adorno de temporada.', price: 45000, imgs: ['lata-reloj-navideno-dhora.jpg'] },
    { id: 'n3', tag: 'Surtido', name: 'Un Grande Amore · Clásica', desc: 'Caja de galletas surtidas y wafers con cobertura de chocolate y coco. Ideal para compartir en familia.', price: 30000, imgs: ['un-grande-amore-clasica.jpg'] },
    { id: 'n4', tag: 'Surtido', name: 'Un Grande Amore · Roja', desc: 'Edición roja con galletas cubiertas de chocolate, barquillos y mantequilla. Lista para regalar sin envolver.', price: 30000, imgs: ['un-grande-amore-roja.jpg'] },
    { id: 'n5', tag: 'Combo', name: 'Dúo Amore', desc: 'Las dos cajas Un Grande Amore juntas: el detalle perfecto para la novena, la oficina o la cena de Navidad.', price: 60000, imgs: ['duo-amore.jpg'] },
    { id: 'n6', tag: 'Decoración', name: 'Latas Cascanueces', desc: 'Latas altas con forma de cascanueces navideño. Decoran la mesa y sirven para guardar dulces o un regalo sorpresa.', price: 30000, imgs: ['latas-cascanueces-1.jpg', 'latas-cascanueces-2.jpg'] }
  ],
  joyas: [
    { id: 'j1', tag: 'Dorado', name: 'Aretes Trenzados Brillo', desc: 'Argollas cortas tipo huggie con diseño trenzado y pequeños brillos. Elegantes de día y de noche.', price: 68000, imgs: ['aretes-trenzados-brillo-1.jpg', 'aretes-trenzados-brillo-2.jpg'] },
    { id: 'j2', tag: 'Tricolor', name: 'Aros de Cuentas', desc: 'Aros medianos con cuentas facetadas en tres tonos de metal. Livianos para uso diario.', price: 50000, imgs: ['aros-de-cuentas.jpg'] },
    { id: 'j3', tag: 'Tricolor', name: 'Aros Pavé', desc: 'Aros planos con franja de brillos y bordes en tres tonos. Un toque de luz sin exagerar.', price: 40000, imgs: ['aros-pave.jpg'] },
    { id: 'j4', tag: 'Tricolor', name: 'Aros Ondulados', desc: 'Aros entorchados que mezclan dorado, rosado y plateado. Combinan con todo.', price: 35000, imgs: ['aros-ondulados.jpg'] },
    { id: 'j5', tag: 'Tricolor', name: 'Aros Cuentas Interiores', desc: 'Aros con detalle de cuentas por dentro y acabado tricolor. Delicados y con movimiento.', price: 58000, imgs: ['aros-cuentas-interiores.jpg'] },
    { id: 'j6', tag: 'Plateado', name: 'Aros Plateados Estriados', desc: 'Aros gruesos con relieve estriado en tono plata. Un statement sencillo y moderno.', price: 50000, imgs: ['aros-plateados-estriados.jpg'] },
    { id: 'j7', tag: 'Dorado', name: 'Aros Grandes Trenzados', desc: 'Aros grandes con textura de cadena trenzada. Para looks que piden protagonismo.', price: 60000, imgs: ['aros-grandes-trenzados.jpg'] },
    { id: 'j8', tag: 'Tricolor', name: 'Aros Anchos Martillados', desc: 'Aros anchos con superficie facetada en tres tonos. Brillan desde cualquier ángulo.', price: 65000, imgs: ['aros-anchos-martillados.jpg'] }
  ],
  sacos: [
    { id: 's1', tag: 'Talla única', name: 'Saco Patchwork Azul', desc: 'Saco tejido tipo patchwork en tonos azules y beige, con una flor grande en pedrería. Suave, cómodo y fácil de combinar.', price: 120000, imgs: ['saco-patchwork-azul.jpg'] },
    { id: 's2', tag: 'Talla única', name: 'Saco Rosas Bordadas', desc: 'Saco color marfil con enredadera de rosas en tonos rosa y verde, y detalles de perlas en el pecho.', price: 120000, imgs: ['saco-rosas-bordadas.jpg'] }
  ],
  pijamas: [
    { id: 'p1', tag: 'Manga larga', name: 'Pijama Mafalda', desc: 'Camisa de manga larga y pantalón con estampado de Mafalda y corazones, con ribete negro. Viene con coletero a juego.', price: 95000, imgs: ['pijama-mafalda.jpg'] },
    { id: 'p2', tag: 'Manga larga', name: 'Pijama Mickey Mouse', desc: 'Camisa de manga larga y pantalón en tono crema con estampado de Mickey y ribete café.', price: 85000, imgs: ['pijama-mickey.jpg'] },
    { id: 'p3', tag: 'Afelpada', name: 'Pijama Gato tipo Yeti', desc: 'Buzo afelpado gris con capota y cara de gato bordada. Abrigado y suavecito para las noches frías.', price: 100000, imgs: ['pijama-gato-yeti.jpg'] },
    { id: 'p4', tag: 'Afelpada', name: 'Pijama Oso', desc: 'Conjunto afelpado: buzo con capota y carita de oso, mangas grises y pantalón gris a juego.', price: 90000, imgs: ['pijama-oso.jpg'] },
    { id: 'p5', tag: 'Manga corta', name: 'Pijama Hello Kitty', desc: 'Camisa de manga corta y pantalón largo en tono crema con estampado de Hello Kitty y ribete rosado.', price: 70000, imgs: ['pijama-hello-kitty.jpg'] },
    { id: 'p6', tag: 'Satinada', name: 'Pijama Snoopy Plateada', desc: 'Pijama satinada color plata: camisa de manga corta y pantalón largo con estampado de Snoopy.', price: 75000, imgs: ['pijama-snoopy-plateada.jpg'] },
    { id: 'p7', tag: 'Afelpada', name: 'Pijama Snoopy Crema y Rosa', desc: 'Buzo afelpado color crema con Snoopy bordado y pantalón rosado con estampado de Snoopy.', price: 70000, imgs: ['pijama-snoopy-afelpada.jpg'] },
    { id: 'p8', tag: 'Manga corta', name: 'Pijama Palmeras Rosa', desc: 'Camiseta rosada cuello en V y pantalón largo con estampado de palmeras. Fresca y cómoda.', price: 85000, imgs: ['pijama-palmeras-rosa.jpg'] },
    { id: 'p9', tag: 'Manga corta', name: 'Pijama Globos Amarilla', desc: 'Camiseta amarilla cuello en V con un globo estampado y pantalón con globos aerostáticos.', price: 85000, imgs: ['pijama-globos-amarilla.jpg'] },
    { id: 'p10', tag: 'Satín', name: 'Pijama Satín Rayas Rosa', desc: 'Pijama en satín a rayas rosa y blanco: camisa de manga corta con ribete negro y pantalón largo.', price: 95000, imgs: ['pijama-satin-rayas.jpg'] },
    { id: 'p11', tag: 'Manga larga', name: 'Pijama Snoopy Gris', desc: 'Camiseta gris de manga larga con Snoopy y Woodstock, y pantalón blanco con estampado de Snoopy.', price: 100000, imgs: ['pijama-snoopy-gris.jpg'] },
    { id: 'p12', tag: 'Manga corta', name: 'Pijama Tulipanes', desc: 'Camisa de manga corta y pantalón largo en tono crema con tulipanes rosados y ribete verde.', price: 70000, imgs: ['pijama-tulipanes.jpg'] },
    { id: 'p13', tag: 'Satín', name: 'Pijama Satín Verde Azulado', desc: 'Pijama en satín verde azulado con rayas sutiles y ribete blanco: camisa de manga larga y pantalón.', price: 120000, imgs: ['pijama-satin-verde-azulado.jpg'] }
  ],
  camisetas: [
    { id: 'c1', tag: 'Pedrería', name: 'Camiseta Hello Kitty Pedrería', desc: 'Camiseta gris de corte amplio con Hello Kitty en pedrería dorada y detalles de encaje. Brilla sin dejar de ser cómoda.', price: 70000, imgs: ['camiseta-hello-kitty-pedreria.jpg'] },
    { id: 'c2', tag: 'Pedrería', name: 'Camiseta Rosada Bordada', desc: 'Camiseta rosada con letras bordadas en un parche de tul desflecado y aplicaciones de pedrería.', price: 75000, imgs: ['camiseta-rosada-bordada.jpg'] },
    { id: 'c3', tag: 'Pedrería', name: 'Camiseta Negra Bordada', desc: 'Camiseta negra con letras bordadas en un parche desflecado, perlas y pedrería.', price: 75000, imgs: ['camiseta-negra-bordada.jpg'] }
  ],
  relojes: [
    { id: 'w1', tag: 'Q&Q', name: 'Reloj Q&Q Rosé Esfera Azul', desc: 'Reloj en tono oro rosa con esfera azul cielo y pequeñas estrellas. Viene en su caja Q&Q, listo para regalar.', price: 90000, imgs: ['reloj-qq-rose-esfera-azul.jpg'] },
    { id: 'w2', tag: 'Q&Q', name: 'Reloj Q&Q Bicolor Flores', desc: 'Correa plateada y oro rosa, esfera blanca con flores en relieve y números romanos. Viene en su caja Q&Q.', price: 90000, imgs: ['reloj-qq-bicolor-flores.jpg'] },
    { id: 'w3', tag: 'Q&Q', name: 'Reloj Q&Q Octagonal Azul', desc: 'Caja octagonal plateada rodeada de cristales y esfera azul en dos tonos. Viene en su caja Q&Q.', price: 90000, imgs: ['reloj-qq-octagonal-azul.jpg'] },
    { id: 'w4', tag: 'Q&Q', name: 'Reloj Q&Q Brazalete Rosé', desc: 'Reloj tipo brazalete en oro rosa con cristales alrededor de la esfera blanca. Delicado y elegante. Viene en su caja Q&Q.', price: 90000, imgs: ['reloj-qq-brazalete-rose.jpg'] },
    { id: 'w5', tag: 'Q&Q', name: 'Reloj Q&Q Rectangular Dorado', desc: 'Caja rectangular dorada con cristales, esfera champaña con textura y números romanos. Viene en su caja Q&Q.', price: 90000, imgs: ['reloj-qq-rectangular-dorado.jpg'] }
  ]
};
