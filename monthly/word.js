/* Monthly report ki asli Word (.docx) file. Pehle wali me sirf web page chhupa hota tha, jo Google Docs, phone aur kai Word me khaali ya bigda dikhta hai.
   LWORD.make(el): el page par laga hona chahiye (chhupa hua chalega), rang aur chaudai wahin se li jaati hai. */
(function () {
  'use strict';
  var W = 10206, PX = 714, NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"', HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  function x(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hex(c) { var m = String(c).match(/[\d.]+/g); if (!m || m.length < 3 || m[3] === '0') return ''; return m.slice(0, 3).map(function (v) { return Math.round(+v).toString(16).padStart(2, '0'); }).join('').toUpperCase(); }
  function cs(e) { return getComputedStyle(e); }
  function skip(e) { return /^(SCRIPT|STYLE|BUTTON|SVG|TEXTAREA|SELECT|INPUT)$/i.test(e.tagName) || cs(e).display === 'none'; }

  function make(root) {
    var media = [], rels = [], nid = 1, app = !!root.querySelector('[data-app]');
    function run(t, st) {
      var p = (st.b ? '<w:b/><w:bCs/>' : st.nb ? '<w:b w:val="0"/><w:bCs w:val="0"/>' : '') + (st.s ? '<w:strike/>' : '') + (st.c && st.c !== '222222' ? '<w:color w:val="' + st.c + '"/>' : '') + (st.z ? '<w:sz w:val="' + st.z + '"/><w:szCs w:val="' + st.z + '"/>' : '') + (st.g ? '<w:shd w:val="clear" w:color="auto" w:fill="' + st.g + '"/>' : '');
      return '<w:r>' + (p ? '<w:rPr>' + p + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + x(t) + '</w:t></w:r>';
    }
    function img(e, max) {
      var m = /^data:image\/(jpeg|png);base64,(.+)$/.exec(e.src || ''); if (!m) return '';
      var r = e.getBoundingClientRect(), w = Math.min(r.width || 300, max * PX / W - (app ? 0 : 8)), h = (r.height || 200) * w / (r.width || 300), k = W / 15 / PX * 9525, cx = Math.round(w * k), cy = Math.round(h * k), id = nid++, ext = m[1] === 'png' ? 'png' : 'jpeg', bin = atob(m[2]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      media.push(['word/media/image' + id + '.' + ext, u]); rels.push('<Relationship Id="rI' + id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image' + id + '.' + ext + '"/>');
      return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="Photo ' + id + '"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + id + '" name="Photo ' + id + '"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rI' + id + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
    }
    function para(runs, o) {
      if (!runs && !o.keep) return '';
      return '<w:p><w:pPr>' + (o.st ? '<w:pStyle w:val="' + o.st + '"/>' : '') + (o.li ? '<w:numPr><w:ilvl w:val="' + (o.li - 1) + '"/><w:numId w:val="1"/></w:numPr>' : '') + (o.bar && !o.st ? '<w:pBdr><w:left w:val="single" w:sz="18" w:space="6" w:color="7CC242"/></w:pBdr>' : '') + (o.cell && !o.st ? '<w:spacing w:before="0" w:after="' + (app ? (o.li ? 60 : 0) : o.li ? 20 : 40) + '" w:line="250" w:lineRule="auto"/>' : app && o.st === 'Heading3' ? '<w:spacing w:before="0" w:after="0"/>' : app && o.cell && o.st === 'Heading1' ? '<w:spacing w:before="100" w:after="140" w:line="240" w:lineRule="auto"/>' : '') + (o.bar && !o.li && !o.st ? '<w:ind w:left="140"/>' : '') + (o.jc ? '<w:jc w:val="' + o.jc + '"/>' : '') + '</w:pPr>' + (runs || '') + '</w:p>';
    }
    // node -> Word ke paragraph aur table. o = { max: chaudai, cell, li, bar, st, jc }
    function blocks(el, o) {
      var out = '', buf = '', end = true;      // end = abhi tak khaali jagah hi aayi, agla akshar bina space ke
      function flush() { out += para(buf.replace(/ <\/w:t><\/w:r>$/, '</w:t></w:r>'), o); buf = ''; end = true; }
      function inline(n) {
        if (n.nodeType === 3) {
          var pre = cs(n.parentElement), t = n.nodeValue; if (/pre/.test(pre.whiteSpace)) { t.split('\n').forEach(function (l, i) { if (i) { buf += '<w:r><w:br/></w:r>'; end = true; } if (l) { buf += run(l, style(n.parentElement)); end = false; } }); return; }
          t = t.replace(/\s+/g, ' '); if (end) t = t.replace(/^ /, ''); if (!t) return; buf += run(t, style(n.parentElement)); end = / $/.test(t); return;
        }
        if (n.nodeType !== 1 || skip(n)) return;
        if (n.tagName === 'BR') { buf += '<w:r><w:br/></w:r>'; end = true; return; }
        if (n.tagName === 'IMG') { buf += img(n, o.max); end = false; return; }
        var d = cs(n).display; if (!/^inline/.test(d)) { flush(); out += block(n, o); return; }
        if (n.tagName === 'A' && /^https:/.test(n.href)) { var id = nid++, was = buf; buf = ''; n.childNodes.forEach(inline); rels.push('<Relationship Id="rI' + id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="' + x(n.href) + '" TargetMode="External"/>'); buf = was + (buf ? '<w:hyperlink r:id="rI' + id + '">' + buf + '</w:hyperlink>' : ''); return; }
        n.childNodes.forEach(inline);
      }
      function style(e) { var c = cs(e), z = Math.round(parseFloat(c.fontSize) * 1.5), h = o.st; return { b: +c.fontWeight >= 600 && !h, nb: h && +c.fontWeight < 600, g: /^inline/.test(c.display) ? hex(c.backgroundColor) : '', s: /line-through/.test(c.textDecorationLine), c: h && !app ? '' : hex(c.color), z: h && !(app && e.tagName === 'SPAN') ? 0 : Math.max(17, Math.min(60, z)) }; }
      el.childNodes.forEach(inline); flush(); return out;
    }
    function copy(o, p) { return Object.assign({}, o, p); }
    function block(e, o) {
      var c = cs(e), t = e.tagName, m = /^H([1-4])$/.exec(t), right = /right|end/.test(c.textAlign) ? 'right' : c.textAlign === 'center' ? 'center' : '';
      if (parseFloat(c.borderLeftWidth) >= 2.5 && t !== 'TABLE') o = copy(o, { bar: 1 });
      if (m) return blocks(e, copy(o, { st: 'Heading' + Math.max(1, m[1] - 1), li: 0 }));
      if (e.dataset.bar) return patti(e, o);
      if (t === 'TABLE') return table(e, o);
      if (t === 'LI') return blocks(e, copy(o, { li: Math.min(3, (o.lv || 0)) || 1 }));
      if (t === 'UL' || t === 'OL') return blocks(e, copy(o, { lv: (o.lv || 0) + 1, li: 0 }));
      if (/flex|grid/.test(c.display)) { var g = side(e, o); if (g) return g; }
      return blocks(e, copy(o, { jc: right || o.jc }));
    }
    function patti(e, o) {      // pragati ki patti: do rang ki patli table
      var w = Math.min(o.max, Math.round(e.getBoundingClientRect().width * W / PX)), a = Math.round(w * e.dataset.bar / 100), g = [[a, e.dataset.c], [w - a, e.dataset.b]].filter(function (x) { return x[0] > 20; }), thin = '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="90" w:lineRule="exact"/></w:pPr></w:p>';
      return '<w:tbl><w:tblPr><w:tblW w:w="' + w + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + g.map(function (x) { return '<w:gridCol w:w="' + x[0] + '"/>'; }).join('') + '</w:tblGrid><w:tr><w:trPr><w:trHeight w:val="90" w:hRule="exact"/></w:trPr>' + g.map(function (x) { return '<w:tc><w:tcPr><w:tcW w:w="' + x[0] + '" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="' + x[1].slice(1).toUpperCase() + '"/></w:tcPr>' + thin + '</w:tc>'; }).join('') + '</w:tr></w:tbl>' + thin;
    }
    function shade(c) { var h = hex(c.backgroundColor); return h && h !== 'FFFFFF' ? '<w:shd w:val="clear" w:color="auto" w:fill="' + h + '"/>' : ''; }
    function wrap(grid, rows, lines, pad) {
      var b = lines ? '<w:tblBorders>' + (lines === 't' ? ['top'] : lines === 'h' ? ['bottom', 'insideH'] : ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']).map(function (k) { return '<w:' + k + ' w:val="single" w:sz="4" w:space="0" w:color="' + (lines === 'd' ? '383838' : app ? 'DFE5D9' : 'C9D0C4') + '"/>'; }).join('') + '</w:tblBorders>' : '';
      return '<w:tbl><w:tblPr><w:tblW w:w="' + grid.reduce(function (a, v) { return a + v; }, 0) + '" w:type="dxa"/>' + b + '<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="' + (pad > 100 ? 160 : 60) + '" w:type="dxa"/><w:left w:w="' + (pad || 100) + '" w:type="dxa"/><w:bottom w:w="' + (pad > 100 ? 110 : 40) + '" w:type="dxa"/><w:right w:w="' + (pad || 100) + '" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + grid.map(function (g) { return '<w:gridCol w:w="' + g + '"/>'; }).join('') + '</w:tblGrid>' + rows + '</w:tbl><w:p><w:pPr><w:spacing w:before="0" w:after="60" w:line="120" w:lineRule="exact"/></w:pPr></w:p>';
    }
    function mar(c) { if (!app) return ''; var C = cs(c), k = W / PX; return '<w:tcMar>' + ['Top', 'Left', 'Bottom', 'Right'].map(function (s) { return '<w:' + s.toLowerCase() + ' w:w="' + Math.round(parseFloat(C['padding' + s]) * k) + '" w:type="dxa"/>'; }).join('') + '</w:tcMar>' + (C.verticalAlign === 'middle' ? '<w:vAlign w:val="center"/>' : ''); }
    function cell(html, w, span, sh, vm) { if (!/<\/w:p>$/.test(html)) html += '<w:p/>'; return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (span > 1 ? '<w:gridSpan w:val="' + span + '"/>' : '') + (vm ? '<w:vMerge' + (vm === 1 ? ' w:val="restart"' : '') + '/>' : '') + sh + '</w:tcPr>' + html + '</w:tc>'; }
    function fit(px, max) { var s = px.reduce(function (a, v) { return a + v; }, 0) || 1, g = px.map(function (v) { return Math.max(300, Math.round(v / s * max)); }), k = max / g.reduce(function (a, v) { return a + v; }, 0); return g.map(function (v) { return Math.floor(v * k); }); }
    function table(e, o) {
      var R = Array.from(e.rows).filter(function (r) { return r.cells.length && cs(r).display !== 'none'; }), n = 0, px = null; if (!R.length) return '';
      var held = [], P = R.map(function (r) {      // har row ke khane, rowspan ke saath: [khana, kahan se, kitne, 1 = shuru / 2 = jaari]
        var k = 0, L = [], roko = function () { while (held[k]) { L.push([held[k].c, k, held[k].s, 2]); var s = held[k].s; if (!--held[k].n) held[k] = 0; k += s; } }; roko();
        Array.from(r.cells).forEach(function (c) { L.push([c, k, c.colSpan, c.rowSpan > 1 ? 1 : 0]); if (c.rowSpan > 1) held[k] = { c: c, s: c.colSpan, n: c.rowSpan - 1 }; k += c.colSpan; roko(); }); n = Math.max(n, k); return L;
      });
      P.some(function (L) { if (L.length === n) { px = L.map(function (a) { return a[0].getBoundingClientRect().width; }); return true; } }); px = px || Array(n).fill(1); var pad = +e.dataset.pad || 100;
      var saath = e.dataset.saath, grid = fit(px, o.max), lines = Array.from(R[0].cells).concat(Array.from(R[R.length - 1].cells)).some(function (c) { return parseFloat(cs(c).borderBottomWidth) > 0; });
      return (e.dataset.jud ? '<!--J-->' : '') + wrap(grid, R.map(function (r, i) {
        var k = 0, h = Array.from(r.cells).every(function (c) { return c.tagName === 'TH'; });
        return '<w:tr><w:trPr><w:cantSplit/>' + (h && !i ? '<w:tblHeader/>' : '') + '</w:trPr>' + P[i].map(function (a) {
          var c = a[0], s = Math.min(a[2], n - k), w = grid.slice(k, k + s).reduce(function (x, v) { return x + v; }, 0), C = cs(c); k += s;
          return cell(a[3] === 2 ? '' : blocks(c, { max: app ? w - Math.round((parseFloat(C.paddingLeft) + parseFloat(C.paddingRight)) * W / PX) : w - 2 * pad, cell: 1, jc: /right|end/.test(C.textAlign) ? 'right' : C.textAlign === 'center' ? 'center' : '' }), w, s, shade(C) + mar(c), a[3]);
        }).join('') + (k < n ? cell('', grid.slice(k).reduce(function (x, v) { return x + v; }, 0), n - k, '') : '') + '</w:tr>';
      }).map(function (h, i) { return saath && (i < R.length - 1 || !e.dataset.ln || e.dataset.ln === 'h' && !e.dataset.jud) ? h.replace(/<w:pPr>(?!<w:pStyle)/g, '<w:pPr><w:keepNext/>') : h; }).join(''), e.dataset.ln || lines, pad);
    }
    function side(e, o) {      // saath-saath rakhe dibbe: ek line = table ki ek row
      var K = Array.from(e.children).filter(function (c) { return !skip(c) && c.getBoundingClientRect().height > 0; }), L = []; if (K.length < 2) return '';
      K.forEach(function (c) { var y = c.getBoundingClientRect(), z = L[L.length - 1]; if (z && y.top < z.b - 4 && y.left > z.r - 4) { z.k.push(c); z.r = y.right; z.b = Math.max(z.b, y.bottom); } else L.push({ k: [c], r: y.right, b: y.bottom }); });
      if (L.every(function (l) { return l.k.length < 2; })) return '';
      return L.map(function (l) { if (l.k.length < 2) return block(l.k[0], o); var g = fit(l.k.map(function (c) { return c.getBoundingClientRect().width; }), o.max); return wrap(g, '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + l.k.map(function (c, i) { return cell(blocks(c, { max: g[i] - 200, cell: 1, jc: i && /between/.test(cs(e).justifyContent) && i === l.k.length - 1 ? 'right' : '' }), g[i], 1, shade(cs(c))); }).join('') + '</w:tr>', false); }).join('');
    }

    var body = blocks(root, { max: W }).replace(/<\/w:tbl><w:p><w:pPr>(?:(?!<\/w:p>).)*<\/w:p><!--J--><w:tbl>.*?<\/w:tblGrid>/g, '').replace(/<!--J-->/g, '');      // jude hue table ek hi table
    var font = '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Nirmala UI"/>';
    var sty = function (id, name, sz, col, bf, af, line) { return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + name + '"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/>' + (line ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="7CC242"/></w:pBdr>' : '') + '<w:spacing w:before="' + bf + '" w:after="' + af + '"/><w:outlineLvl w:val="' + (id.slice(-1) - 1) + '"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="' + col + '"/><w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/></w:rPr></w:style>'; };
    var F = [
      ['[Content_Types].xml', HEAD + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>'],
      ['_rels/.rels', HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/document.xml', HEAD + '<w:document ' + NS + '><w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>'],
      ['word/_rels/document.xml.rels', HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/><Relationship Id="rT" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>' + rels.join('') + '</Relationships>'],
      ['word/styles.xml', HEAD + '<w:styles ' + NS + '><w:docDefaults><w:rPrDefault><w:rPr>' + font + '<w:color w:val="222222"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' + sty('Heading1', 'heading 1', app ? 46 : 36, '383838', 0, 60) + (app ? sty('Heading2', 'heading 2', 32, '222222', 260, 100) : sty('Heading2', 'heading 2', 26, '3F7F22', 260, 100, 1)) + sty('Heading3', 'heading 3', 23, '383838', 160, 60) + '</w:styles>'],
      ['word/settings.xml', HEAD + '<w:settings ' + NS + '><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>'],
      ['word/numbering.xml', HEAD + '<w:numbering ' + NS + '><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/>' + [0, 1, 2].map(function (i) { return '<w:lvl w:ilvl="' + i + '"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="' + (320 * (i + 1)) + '" w:hanging="220"/></w:pPr></w:lvl>'; }).join('') + '</w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>']
    ].concat(media);
    return zip(F);
  }

  var CT = null;
  function crc(u) { if (!CT) { CT = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ c >>> 1 : c >>> 1; CT[n] = c >>> 0; } } var r = -1; for (var i = 0; i < u.length; i++) r = CT[(r ^ u[i]) & 255] ^ r >>> 8; return (r ^ -1) >>> 0; }
  function zip(F) {      // bina dabaye zip: photo pehle se dabi hui hoti hain
    var enc = new TextEncoder(), parts = [], dir = [], at = 0, now = new Date(), tm = now.getHours() << 11 | now.getMinutes() << 5, dt = now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate();
    F.forEach(function (f) {
      var nm = enc.encode(f[0]), d = typeof f[1] === 'string' ? enc.encode(f[1]) : f[1], c = crc(d), h = new DataView(new ArrayBuffer(30)), g = new DataView(new ArrayBuffer(46));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(10, tm, true); h.setUint16(12, dt, true); h.setUint32(14, c, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nm.length, true);
      g.setUint32(0, 0x02014b50, true); g.setUint16(4, 20, true); g.setUint16(6, 20, true); g.setUint16(8, 0x800, true); g.setUint16(12, tm, true); g.setUint16(14, dt, true); g.setUint32(16, c, true); g.setUint32(20, d.length, true); g.setUint32(24, d.length, true); g.setUint16(28, nm.length, true); g.setUint32(42, at, true);
      parts.push(h.buffer, nm, d); dir.push(g.buffer, nm); at += 30 + nm.length + d.length;
    });
    var sz = dir.reduce(function (a, v) { return a + v.byteLength; }, 0), z = new DataView(new ArrayBuffer(22)); z.setUint32(0, 0x06054b50, true); z.setUint16(8, F.length, true); z.setUint16(10, F.length, true); z.setUint32(12, sz, true); z.setUint32(16, at, true);
    return new Blob(parts.concat(dir, [z.buffer]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  window.LWORD = { make: make };
})();
