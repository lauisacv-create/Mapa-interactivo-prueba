var wms_layers = [];

var format_MUNICIPIOSCAPAFINALcopy_0 = new ol.format.GeoJSON();
var features_MUNICIPIOSCAPAFINALcopy_0 = format_MUNICIPIOSCAPAFINALcopy_0.readFeatures(json_MUNICIPIOSCAPAFINALcopy_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MUNICIPIOSCAPAFINALcopy_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MUNICIPIOSCAPAFINALcopy_0.addFeatures(features_MUNICIPIOSCAPAFINALcopy_0);
var lyr_MUNICIPIOSCAPAFINALcopy_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MUNICIPIOSCAPAFINALcopy_0, 
                style: style_MUNICIPIOSCAPAFINALcopy_0,
                popuplayertitle: "MUNICIPIOS CAPA FINAL copy",
                interactive: true,
    title: 'MUNICIPIOS CAPA FINAL copy<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_0.png" /> RPF 1<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_1.png" /> RPF 2<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_2.png" /> RPF 3<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_3.png" /> RPF 4<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_4.png" /> RPF 5<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_5.png" /> RPF 6<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_6.png" /> RPF 7<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_7.png" /> RPF 8<br />\
    <img src="styles/legend/MUNICIPIOSCAPAFINALcopy_0_8.png" /> RPF 9<br />'
        });
var format_RPF6copy_1 = new ol.format.GeoJSON();
var features_RPF6copy_1 = format_RPF6copy_1.readFeatures(json_RPF6copy_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RPF6copy_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RPF6copy_1.addFeatures(features_RPF6copy_1);
var lyr_RPF6copy_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RPF6copy_1, 
                style: style_RPF6copy_1,
                popuplayertitle: "RPF 6 copy",
                interactive: false,
                title: '<img src="styles/legend/RPF6copy_1.png" /> RPF 6 copy'
            });
var format_RPF6CON2_2 = new ol.format.GeoJSON();
var features_RPF6CON2_2 = format_RPF6CON2_2.readFeatures(json_RPF6CON2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RPF6CON2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RPF6CON2_2.addFeatures(features_RPF6CON2_2);
var lyr_RPF6CON2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RPF6CON2_2, 
                style: style_RPF6CON2_2,
                popuplayertitle: "RPF 6 CON 2",
                interactive: false,
                title: '<img src="styles/legend/RPF6CON2_2.png" /> RPF 6 CON 2'
            });

lyr_MUNICIPIOSCAPAFINALcopy_0.setVisible(true);lyr_RPF6copy_1.setVisible(true);lyr_RPF6CON2_2.setVisible(true);
var layersList = [lyr_MUNICIPIOSCAPAFINALcopy_0,lyr_RPF6copy_1,lyr_RPF6CON2_2];
lyr_MUNICIPIOSCAPAFINALcopy_0.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'País': 'País', 'Departamen': 'Departamen', 'Municipio': 'Municipio', 'Código Mun': 'Código Mun', 'CAT': 'CAT', 'REGIÓN': 'REGIÓN', });
lyr_RPF6copy_1.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'País': 'País', 'Departamen': 'Departamen', 'Municipio': 'Municipio', 'Código Mun': 'Código Mun', 'CAT': 'CAT', 'REGIÓN': 'REGIÓN', });
lyr_RPF6CON2_2.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'País': 'País', 'Departamen': 'Departamen', 'Municipio': 'Municipio', 'Código Mu': 'Código Mu', 'CAT': 'CAT', 'REGIÓN': 'REGIÓN', });
lyr_MUNICIPIOSCAPAFINALcopy_0.set('fieldImages', {'ogc_fid': 'Range', 'País': 'TextEdit', 'Departamen': 'TextEdit', 'Municipio': 'TextEdit', 'Código Mun': 'TextEdit', 'CAT': 'TextEdit', 'REGIÓN': 'TextEdit', });
lyr_RPF6copy_1.set('fieldImages', {'ogc_fid': 'Range', 'País': 'TextEdit', 'Departamen': 'TextEdit', 'Municipio': 'TextEdit', 'Código Mun': 'TextEdit', 'CAT': 'TextEdit', 'REGIÓN': 'TextEdit', });
lyr_RPF6CON2_2.set('fieldImages', {'ogc_fid': 'Range', 'País': 'TextEdit', 'Departamen': 'TextEdit', 'Municipio': 'TextEdit', 'Código Mu': 'TextEdit', 'CAT': 'TextEdit', 'REGIÓN': 'TextEdit', });
lyr_MUNICIPIOSCAPAFINALcopy_0.set('fieldLabels', {'ogc_fid': 'no label', 'País': 'no label', 'Departamen': 'no label', 'Municipio': 'inline label - always visible', 'Código Mun': 'no label', 'CAT': 'no label', 'REGIÓN': 'inline label - visible with data', });
lyr_RPF6copy_1.set('fieldLabels', {'ogc_fid': 'no label', 'País': 'no label', 'Departamen': 'no label', 'Municipio': 'no label', 'Código Mun': 'no label', 'CAT': 'no label', 'REGIÓN': 'no label', });
lyr_RPF6CON2_2.set('fieldLabels', {'ogc_fid': 'no label', 'País': 'no label', 'Departamen': 'no label', 'Municipio': 'no label', 'Código Mu': 'no label', 'CAT': 'no label', 'REGIÓN': 'no label', });
lyr_RPF6CON2_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});