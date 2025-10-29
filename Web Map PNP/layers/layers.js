ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([11183638.468525, -101903.079986, 11184351.543293, -101552.276390]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_garisJalanUtama_1 = new ol.format.GeoJSON();
var features_garisJalanUtama_1 = format_garisJalanUtama_1.readFeatures(json_garisJalanUtama_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_garisJalanUtama_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_garisJalanUtama_1.addFeatures(features_garisJalanUtama_1);
var lyr_garisJalanUtama_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_garisJalanUtama_1, 
                style: style_garisJalanUtama_1,
                popuplayertitle: 'garis - Jalan Utama',
                interactive: true,
                title: '<img src="styles/legend/garisJalanUtama_1.png" /> garis - Jalan Utama'
            });
var format_garisKoridor_2 = new ol.format.GeoJSON();
var features_garisKoridor_2 = format_garisKoridor_2.readFeatures(json_garisKoridor_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_garisKoridor_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_garisKoridor_2.addFeatures(features_garisKoridor_2);
var lyr_garisKoridor_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_garisKoridor_2, 
                style: style_garisKoridor_2,
                popuplayertitle: 'garis - Koridor',
                interactive: true,
                title: '<img src="styles/legend/garisKoridor_2.png" /> garis - Koridor'
            });
var format_poligon_3 = new ol.format.GeoJSON();
var features_poligon_3 = format_poligon_3.readFeatures(json_poligon_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poligon_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poligon_3.addFeatures(features_poligon_3);
var lyr_poligon_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poligon_3, 
                style: style_poligon_3,
                popuplayertitle: 'poligon',
                interactive: true,
                title: '<img src="styles/legend/poligon_3.png" /> poligon'
            });
var format_titik_4 = new ol.format.GeoJSON();
var features_titik_4 = format_titik_4.readFeatures(json_titik_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik_4.addFeatures(features_titik_4);
var lyr_titik_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik_4, 
                style: style_titik_4,
                popuplayertitle: 'titik',
                interactive: true,
                title: '<img src="styles/legend/titik_4.png" /> titik'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_garisJalanUtama_1.setVisible(true);lyr_garisKoridor_2.setVisible(true);lyr_poligon_3.setVisible(true);lyr_titik_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_garisJalanUtama_1,lyr_garisKoridor_2,lyr_poligon_3,lyr_titik_4];
lyr_garisJalanUtama_1.set('fieldAliases', {'id': 'id', 'Panjang': 'Panjang', 'Nama Jalan': 'Nama Jalan', });
lyr_garisKoridor_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'panjang': 'panjang', });
lyr_poligon_3.set('fieldAliases', {'id': 'id', 'Luas': 'Luas', });
lyr_titik_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'X': 'X', 'Y': 'Y', 'Y\'': 'Y\'', });
lyr_garisJalanUtama_1.set('fieldImages', {'id': 'TextEdit', 'Panjang': '', 'Nama Jalan': '', });
lyr_garisKoridor_2.set('fieldImages', {'id': 'TextEdit', 'Nama': '', 'panjang': '', });
lyr_poligon_3.set('fieldImages', {'id': 'TextEdit', 'Luas': '', });
lyr_titik_4.set('fieldImages', {'id': 'TextEdit', 'Nama': '', 'X': '', 'Y': '', 'Y\'': '', });
lyr_garisJalanUtama_1.set('fieldLabels', {'id': 'no label', 'Panjang': 'no label', 'Nama Jalan': 'inline label - visible with data', });
lyr_garisKoridor_2.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', 'panjang': 'no label', });
lyr_poligon_3.set('fieldLabels', {'id': 'inline label - visible with data', 'Luas': 'no label', });
lyr_titik_4.set('fieldLabels', {'id': 'inline label - always visible', 'Nama': 'inline label - visible with data', 'X': 'no label', 'Y': 'no label', 'Y\'': 'no label', });
lyr_titik_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});