// node_modules/acorn/dist/acorn.mjs
var astralIdentifierCodes = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 31, 4, 33, 15, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 199, 7, 137, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 55, 9, 7, 0, 259, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 481, 1, 61, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 12, 2, 9, 1, 3, 0, 33, 1, 1357, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 233, 0, 3, 0, 8, 1, 6, 0, 475, 6, 110, 6, 6, 9, 4759, 9, 787719, 239];
var astralIdentifierStartCodes = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 13, 65, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 7, 25, 39, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 5, 18, 21, 18, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 18, 0, 182, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 24, 43, 22, 0, 239, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 111, 6, 206, 13, 310, 2314, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 33, 24, 3, 24, 45, 74, 6, 0, 67, 12, 65, 1, 2, 0, 15, 4, 10, 7386, 37, 33, 96, 114, 14, 913, 15, 50, 7710, 3, 2, 6, 2, 1, 2, 296, 10, 0, 30, 2, 3, 0, 15, 4, 8, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 340, 2, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 129, 15, 6, 55, 50, 49, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 208, 30, 2, 2, 2, 1, 2, 6, 3, 4, 10, 1, 225, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4382, 2, 5773, 3, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 8489, 39815, 11327];
var nonASCIIidentifierChars = "\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65";
var nonASCIIidentifierStartChars = "\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC";
var reservedWords = {
  3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
  5: "class enum extends super const export import",
  6: "enum",
  strict: "implements interface let package private protected public static yield",
  strictBind: "eval arguments"
};
var ecma5AndLessKeywords = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";
var keywords$1 = {
  5: ecma5AndLessKeywords,
  "5module": ecma5AndLessKeywords + " export import",
  6: ecma5AndLessKeywords + " const class extends export import super"
};
var keywordRelationalOperator = /^in(stanceof)?$/;
var nonASCIIidentifierStart = new RegExp("[" + nonASCIIidentifierStartChars + "]");
var nonASCIIidentifier = new RegExp("[" + nonASCIIidentifierStartChars + nonASCIIidentifierChars + "]");
function isInAstralSet(code2, set) {
  var pos = 65536;
  for (var i2 = 0; i2 < set.length; i2 += 2) {
    pos += set[i2];
    if (pos > code2) {
      return false;
    }
    pos += set[i2 + 1];
    if (pos >= code2) {
      return true;
    }
  }
  return false;
}
function isIdentifierStart(code2, astral) {
  if (code2 < 65) {
    return code2 === 36;
  }
  if (code2 < 91) {
    return true;
  }
  if (code2 < 97) {
    return code2 === 95;
  }
  if (code2 < 123) {
    return true;
  }
  if (code2 <= 65535) {
    return code2 >= 170 && nonASCIIidentifierStart.test(String.fromCharCode(code2));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code2, astralIdentifierStartCodes);
}
function isIdentifierChar(code2, astral) {
  if (code2 < 48) {
    return code2 === 36;
  }
  if (code2 < 58) {
    return true;
  }
  if (code2 < 65) {
    return false;
  }
  if (code2 < 91) {
    return true;
  }
  if (code2 < 97) {
    return code2 === 95;
  }
  if (code2 < 123) {
    return true;
  }
  if (code2 <= 65535) {
    return code2 >= 170 && nonASCIIidentifier.test(String.fromCharCode(code2));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code2, astralIdentifierStartCodes) || isInAstralSet(code2, astralIdentifierCodes);
}
var TokenType = function TokenType2(label2, conf) {
  if (conf === void 0) conf = {};
  this.label = label2;
  this.keyword = conf.keyword;
  this.beforeExpr = !!conf.beforeExpr;
  this.startsExpr = !!conf.startsExpr;
  this.isLoop = !!conf.isLoop;
  this.isAssign = !!conf.isAssign;
  this.prefix = !!conf.prefix;
  this.postfix = !!conf.postfix;
  this.binop = conf.binop || null;
  this.updateContext = null;
};
function binop(name, prec) {
  return new TokenType(name, { beforeExpr: true, binop: prec });
}
var beforeExpr = { beforeExpr: true };
var startsExpr = { startsExpr: true };
var keywords = {};
function kw(name, options) {
  if (options === void 0) options = {};
  options.keyword = name;
  return keywords[name] = new TokenType(name, options);
}
var types$1 = {
  num: new TokenType("num", startsExpr),
  regexp: new TokenType("regexp", startsExpr),
  string: new TokenType("string", startsExpr),
  name: new TokenType("name", startsExpr),
  privateId: new TokenType("privateId", startsExpr),
  eof: new TokenType("eof"),
  // Punctuation token types.
  bracketL: new TokenType("[", { beforeExpr: true, startsExpr: true }),
  bracketR: new TokenType("]"),
  braceL: new TokenType("{", { beforeExpr: true, startsExpr: true }),
  braceR: new TokenType("}"),
  parenL: new TokenType("(", { beforeExpr: true, startsExpr: true }),
  parenR: new TokenType(")"),
  comma: new TokenType(",", beforeExpr),
  semi: new TokenType(";", beforeExpr),
  colon: new TokenType(":", beforeExpr),
  dot: new TokenType("."),
  question: new TokenType("?", beforeExpr),
  questionDot: new TokenType("?."),
  arrow: new TokenType("=>", beforeExpr),
  template: new TokenType("template"),
  invalidTemplate: new TokenType("invalidTemplate"),
  ellipsis: new TokenType("...", beforeExpr),
  backQuote: new TokenType("`", startsExpr),
  dollarBraceL: new TokenType("${", { beforeExpr: true, startsExpr: true }),
  // Operators. These carry several kinds of properties to help the
  // parser use them properly (the presence of these properties is
  // what categorizes them as operators).
  //
  // `binop`, when present, specifies that this operator is a binary
  // operator, and will refer to its precedence.
  //
  // `prefix` and `postfix` mark the operator as a prefix or postfix
  // unary operator.
  //
  // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
  // binary operators with a very low precedence, that should result
  // in AssignmentExpression nodes.
  eq: new TokenType("=", { beforeExpr: true, isAssign: true }),
  assign: new TokenType("_=", { beforeExpr: true, isAssign: true }),
  incDec: new TokenType("++/--", { prefix: true, postfix: true, startsExpr: true }),
  prefix: new TokenType("!/~", { beforeExpr: true, prefix: true, startsExpr: true }),
  logicalOR: binop("||", 1),
  logicalAND: binop("&&", 2),
  bitwiseOR: binop("|", 3),
  bitwiseXOR: binop("^", 4),
  bitwiseAND: binop("&", 5),
  equality: binop("==/!=/===/!==", 6),
  relational: binop("</>/<=/>=", 7),
  bitShift: binop("<</>>/>>>", 8),
  plusMin: new TokenType("+/-", { beforeExpr: true, binop: 9, prefix: true, startsExpr: true }),
  modulo: binop("%", 10),
  star: binop("*", 10),
  slash: binop("/", 10),
  starstar: new TokenType("**", { beforeExpr: true }),
  coalesce: binop("??", 1),
  // Keyword token types.
  _break: kw("break"),
  _case: kw("case", beforeExpr),
  _catch: kw("catch"),
  _continue: kw("continue"),
  _debugger: kw("debugger"),
  _default: kw("default", beforeExpr),
  _do: kw("do", { isLoop: true, beforeExpr: true }),
  _else: kw("else", beforeExpr),
  _finally: kw("finally"),
  _for: kw("for", { isLoop: true }),
  _function: kw("function", startsExpr),
  _if: kw("if"),
  _return: kw("return", beforeExpr),
  _switch: kw("switch"),
  _throw: kw("throw", beforeExpr),
  _try: kw("try"),
  _var: kw("var"),
  _const: kw("const"),
  _while: kw("while", { isLoop: true }),
  _with: kw("with"),
  _new: kw("new", { beforeExpr: true, startsExpr: true }),
  _this: kw("this", startsExpr),
  _super: kw("super", startsExpr),
  _class: kw("class", startsExpr),
  _extends: kw("extends", beforeExpr),
  _export: kw("export"),
  _import: kw("import", startsExpr),
  _null: kw("null", startsExpr),
  _true: kw("true", startsExpr),
  _false: kw("false", startsExpr),
  _in: kw("in", { beforeExpr: true, binop: 7 }),
  _instanceof: kw("instanceof", { beforeExpr: true, binop: 7 }),
  _typeof: kw("typeof", { beforeExpr: true, prefix: true, startsExpr: true }),
  _void: kw("void", { beforeExpr: true, prefix: true, startsExpr: true }),
  _delete: kw("delete", { beforeExpr: true, prefix: true, startsExpr: true })
};
var keywordMap = typeof Map === "function" ? new Map(Object.entries(keywords)) : null;
var getKeyword = keywordMap ? function(name) {
  return keywordMap.get(name);
} : function(name) {
  return keywords[name];
};
var lineBreak = /\r\n?|\n|\u2028|\u2029/;
var lineBreakG = new RegExp(lineBreak.source, "g");
function isNewLine(code2) {
  return code2 === 10 || code2 === 13 || code2 === 8232 || code2 === 8233;
}
function nextLineBreak(code2, from2, end) {
  if (end === void 0) end = code2.length;
  for (var i2 = from2; i2 < end; i2++) {
    var next2 = code2.charCodeAt(i2);
    if (isNewLine(next2)) {
      return i2 < end - 1 && next2 === 13 && code2.charCodeAt(i2 + 1) === 10 ? i2 + 2 : i2 + 1;
    }
  }
  return -1;
}
var nonASCIIwhitespace = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/;
var skipWhitespace = /(?:[\n\r\u2028\u2029]\s*(:?-->.*)?|\s|\/\/.*|<!--.*|\/\*[^]*?\*\/)*/g;
var skipWhitespaceModule = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;
function whitespaceRE(mod) {
  return mod ? skipWhitespaceModule : skipWhitespace;
}
var ref = Object.prototype;
var hasOwnProperty = ref.hasOwnProperty;
var toString = ref.toString;
var hasOwn = Object.hasOwn || (function(obj, propName) {
  return hasOwnProperty.call(obj, propName);
});
var isArray = Array.isArray || (function(obj) {
  return toString.call(obj) === "[object Array]";
});
var regexpCache = /* @__PURE__ */ Object.create(null);
function wordsRegexp(words3) {
  return regexpCache[words3] || (regexpCache[words3] = new RegExp("^(?:" + words3.replace(/ /g, "|") + ")$"));
}
function codePointToString(code2) {
  if (code2 <= 65535) {
    return String.fromCharCode(code2);
  }
  code2 -= 65536;
  return String.fromCharCode((code2 >> 10) + 55296, (code2 & 1023) + 56320);
}
var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
var Position = function Position2(line, col) {
  this.line = line;
  this.column = col;
};
Position.prototype.offset = function offset(n) {
  return new Position(this.line, this.column + n);
};
var SourceLocation = function SourceLocation2(p, start, end) {
  this.start = start;
  this.end = end;
  if (p.sourceFile !== null) {
    this.source = p.sourceFile;
  }
};
function getLineInfo(input, offset2) {
  for (var line = 1, cur = 0; ; ) {
    var nextBreak = nextLineBreak(input, cur, offset2);
    if (nextBreak < 0) {
      return new Position(line, offset2 - cur);
    }
    ++line;
    cur = nextBreak;
  }
}
var defaultOptions = {
  // `ecmaVersion` indicates the ECMAScript version to parse. Must be
  // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
  // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
  // (the latest version the library supports). This influences
  // support for strict mode, the set of reserved words, and support
  // for new syntax features.
  ecmaVersion: null,
  // `sourceType` indicates the mode the code should be parsed in.
  // Can be either `"script"`, `"module"` or `"commonjs"`. This influences global
  // strict mode and parsing of `import` and `export` declarations.
  sourceType: "script",
  // When set to true, enable strict parsing mode even if `sourceType`
  // is `"script"`.
  strict: false,
  // `onInsertedSemicolon` can be a callback that will be called when
  // a semicolon is automatically inserted. It will be passed the
  // position of the inserted semicolon as an offset, and if
  // `locations` is enabled, it is given the location as a `{line,
  // column}` object as second argument.
  onInsertedSemicolon: null,
  // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
  // trailing commas.
  onTrailingComma: null,
  // By default, reserved words are only enforced if ecmaVersion >= 5.
  // Set `allowReserved` to a boolean value to explicitly turn this on
  // an off. When this option has the value "never", reserved words
  // and keywords can also not be used as property names.
  allowReserved: null,
  // When enabled, a return at the top level is not considered an
  // error.
  allowReturnOutsideFunction: false,
  // When enabled, import/export statements are not constrained to
  // appearing at the top of the program, and an import.meta expression
  // in a script isn't considered an error.
  allowImportExportEverywhere: false,
  // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
  // When enabled, await identifiers are allowed to appear at the top-level scope,
  // but they are still not allowed in non-async functions.
  allowAwaitOutsideFunction: null,
  // When enabled, super identifiers are not constrained to
  // appearing in methods and do not raise an error when they appear elsewhere.
  allowSuperOutsideMethod: null,
  // When enabled, hashbang directive in the beginning of file is
  // allowed and treated as a line comment. Enabled by default when
  // `ecmaVersion` >= 2023.
  allowHashBang: false,
  // By default, the parser will verify that private properties are
  // only used in places where they are valid and have been declared.
  // Set this to false to turn such checks off.
  checkPrivateFields: true,
  // When `locations` is on, `loc` properties holding objects with
  // `start` and `end` properties in `{line, column}` form (with
  // line being 1-based and column 0-based) will be attached to the
  // nodes.
  locations: false,
  // Pass an optional `{line, column}` object to use for the start of
  // the parse. This is mostly useful when using `parseExpressionAt`
  // with `locations: true`, to prevent the parser from having to
  // determine the line position at the start position.
  startLocation: null,
  // A function can be passed as `onToken` option, which will
  // cause Acorn to call that function with object in the same
  // format as tokens returned from `tokenizer().getToken()`. Note
  // that you are not allowed to call the parser from the
  // callback—that will corrupt its internal state.
  onToken: null,
  // A function can be passed as `onComment` option, which will
  // cause Acorn to call that function with `(block, text, start,
  // end)` parameters whenever a comment is skipped. `block` is a
  // boolean indicating whether this is a block (`/* */`) comment,
  // `text` is the content of the comment, and `start` and `end` are
  // character offsets that denote the start and end of the comment.
  // When the `locations` option is on, two more parameters are
  // passed, the full `{line, column}` locations of the start and
  // end of the comments. Note that you are not allowed to call the
  // parser from the callback—that will corrupt its internal state.
  // When this option has an array as value, objects representing the
  // comments are pushed to it.
  onComment: null,
  // Nodes have their start and end characters offsets recorded in
  // `start` and `end` properties (directly on the node, rather than
  // the `loc` object, which holds line/column data. To also add a
  // [semi-standardized][range] `range` property holding a `[start,
  // end]` array with the same numbers, set the `ranges` option to
  // `true`.
  //
  // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
  ranges: false,
  // It is possible to parse multiple files into a single AST by
  // passing the tree produced by parsing the first file as
  // `program` option in subsequent parses. This will add the
  // toplevel forms of the parsed file to the `Program` (top) node
  // of an existing parse tree.
  program: null,
  // When `locations` is on, you can pass this to record the source
  // file in every node's `loc` object.
  sourceFile: null,
  // This value, if given, is stored in every node, whether
  // `locations` is on or off.
  directSourceFile: null,
  // When enabled, parenthesized expressions are represented by
  // (non-standard) ParenthesizedExpression nodes
  preserveParens: false
};
var warnedAboutEcmaVersion = false;
function getOptions(opts) {
  var options = {};
  for (var opt in defaultOptions) {
    options[opt] = opts && hasOwn(opts, opt) ? opts[opt] : defaultOptions[opt];
  }
  if (options.ecmaVersion === "latest") {
    options.ecmaVersion = 1e8;
  } else if (options.ecmaVersion == null) {
    if (!warnedAboutEcmaVersion && typeof console === "object" && console.warn) {
      warnedAboutEcmaVersion = true;
      console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.");
    }
    options.ecmaVersion = 11;
  } else if (options.ecmaVersion >= 2015) {
    options.ecmaVersion -= 2009;
  }
  if (options.allowReserved == null) {
    options.allowReserved = options.ecmaVersion < 5;
  }
  if (!opts || opts.allowHashBang == null) {
    options.allowHashBang = options.ecmaVersion >= 14;
  }
  if (isArray(options.onToken)) {
    var tokens = options.onToken;
    options.onToken = function(token) {
      return tokens.push(token);
    };
  }
  if (isArray(options.onComment)) {
    options.onComment = pushComment(options, options.onComment);
  }
  if (options.sourceType === "commonjs" && options.allowAwaitOutsideFunction) {
    throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs");
  }
  return options;
}
function pushComment(options, array) {
  return function(block, text, start, end, startLoc, endLoc) {
    var comment = {
      type: block ? "Block" : "Line",
      value: text,
      start,
      end
    };
    if (options.locations) {
      comment.loc = new SourceLocation(this, startLoc, endLoc);
    }
    if (options.ranges) {
      comment.range = [start, end];
    }
    array.push(comment);
  };
}
var SCOPE_TOP = 1;
var SCOPE_FUNCTION = 2;
var SCOPE_ASYNC = 4;
var SCOPE_GENERATOR = 8;
var SCOPE_ARROW = 16;
var SCOPE_SIMPLE_CATCH = 32;
var SCOPE_SUPER = 64;
var SCOPE_DIRECT_SUPER = 128;
var SCOPE_CLASS_STATIC_BLOCK = 256;
var SCOPE_CLASS_FIELD_INIT = 512;
var SCOPE_SWITCH = 1024;
var SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;
function functionFlags(async, generator) {
  return SCOPE_FUNCTION | (async ? SCOPE_ASYNC : 0) | (generator ? SCOPE_GENERATOR : 0);
}
var BIND_NONE = 0;
var BIND_VAR = 1;
var BIND_LEXICAL = 2;
var BIND_FUNCTION = 3;
var BIND_SIMPLE_CATCH = 4;
var BIND_OUTSIDE = 5;
var Parser = function Parser2(options, input, startPos) {
  this.options = options = getOptions(options);
  this.sourceFile = options.sourceFile;
  this.keywords = wordsRegexp(keywords$1[options.ecmaVersion >= 6 ? 6 : options.sourceType === "module" ? "5module" : 5]);
  var reserved = "";
  if (options.allowReserved !== true) {
    reserved = reservedWords[options.ecmaVersion >= 6 ? 6 : options.ecmaVersion === 5 ? 5 : 3];
    if (options.sourceType === "module") {
      reserved += " await";
    }
  }
  this.reservedWords = wordsRegexp(reserved);
  var reservedStrict = (reserved ? reserved + " " : "") + reservedWords.strict;
  this.reservedWordsStrict = wordsRegexp(reservedStrict);
  this.reservedWordsStrictBind = wordsRegexp(reservedStrict + " " + reservedWords.strictBind);
  this.input = String(input);
  this.containsEsc = false;
  this.pos = startPos || 0;
  this.curLine = 1;
  if (options.startLocation) {
    this.lineStart = this.pos - options.startLocation.column;
    this.curLine = options.startLocation.line;
  } else if (startPos) {
    this.lineStart = this.input.lastIndexOf("\n", startPos - 1) + 1;
    if (this.options.locations) {
      this.curLine = this.input.slice(0, this.lineStart).split(lineBreak).length;
    }
  } else {
    this.lineStart = 0;
  }
  this.type = types$1.eof;
  this.value = null;
  this.start = this.end = this.pos;
  this.startLoc = this.endLoc = this.curPosition();
  this.lastTokEndLoc = this.lastTokStartLoc = null;
  this.lastTokStart = this.lastTokEnd = this.pos;
  this.context = this.initialContext();
  this.exprAllowed = true;
  this.inModule = options.sourceType === "module";
  this.strict = this.inModule || options.strict === true || this.strictDirective(this.pos);
  this.potentialArrowAt = -1;
  this.potentialArrowInForAwait = false;
  this.statementStart = -1;
  this.yieldPos = this.awaitPos = this.awaitIdentPos = 0;
  this.labels = [];
  this.undefinedExports = /* @__PURE__ */ Object.create(null);
  if (this.pos === 0 && options.allowHashBang && this.input.slice(0, 2) === "#!") {
    this.skipLineComment(2);
  }
  this.scopeStack = [];
  this.enterScope(
    this.options.sourceType === "commonjs" ? SCOPE_FUNCTION : SCOPE_TOP
  );
  this.regexpState = null;
  this.privateNameStack = [];
};
var prototypeAccessors = { inFunction: { configurable: true }, inGenerator: { configurable: true }, inAsync: { configurable: true }, canAwait: { configurable: true }, allowReturn: { configurable: true }, allowSuper: { configurable: true }, allowDirectSuper: { configurable: true }, treatFunctionsAsVar: { configurable: true }, allowNewDotTarget: { configurable: true }, allowUsing: { configurable: true }, inClassStaticBlock: { configurable: true } };
Parser.prototype.parse = function parse() {
  var this$1$1 = this;
  var node = this.options.program || this.startNode();
  this.nextToken();
  return this.catchStackOverflow(function() {
    return this$1$1.parseTopLevel(node);
  });
};
prototypeAccessors.inFunction.get = function() {
  return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0;
};
prototypeAccessors.inGenerator.get = function() {
  return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0;
};
prototypeAccessors.inAsync.get = function() {
  return (this.currentVarScope().flags & SCOPE_ASYNC) > 0;
};
prototypeAccessors.canAwait.get = function() {
  for (var i2 = this.scopeStack.length - 1; i2 >= 0; i2--) {
    var ref2 = this.scopeStack[i2];
    var flags = ref2.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) {
      return false;
    }
    if (flags & SCOPE_FUNCTION) {
      return (flags & SCOPE_ASYNC) > 0;
    }
  }
  return this.inModule && this.options.ecmaVersion >= 13 || this.options.allowAwaitOutsideFunction;
};
prototypeAccessors.allowReturn.get = function() {
  if (this.inFunction) {
    return true;
  }
  if (this.options.allowReturnOutsideFunction && this.currentVarScope().flags & SCOPE_TOP) {
    return true;
  }
  return false;
};
prototypeAccessors.allowSuper.get = function() {
  var ref2 = this.currentThisScope();
  var flags = ref2.flags;
  return (flags & SCOPE_SUPER) > 0 || this.options.allowSuperOutsideMethod;
};
prototypeAccessors.allowDirectSuper.get = function() {
  return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0;
};
prototypeAccessors.treatFunctionsAsVar.get = function() {
  return this.treatFunctionsAsVarInScope(this.currentScope());
};
prototypeAccessors.allowNewDotTarget.get = function() {
  for (var i2 = this.scopeStack.length - 1; i2 >= 0; i2--) {
    var ref2 = this.scopeStack[i2];
    var flags = ref2.flags;
    if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) || flags & SCOPE_FUNCTION && !(flags & SCOPE_ARROW)) {
      return true;
    }
  }
  return false;
};
prototypeAccessors.allowUsing.get = function() {
  var ref2 = this.currentScope();
  var flags = ref2.flags;
  if (flags & SCOPE_SWITCH) {
    return false;
  }
  if (!this.inModule && flags & SCOPE_TOP) {
    return false;
  }
  return true;
};
prototypeAccessors.inClassStaticBlock.get = function() {
  return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0;
};
Parser.extend = function extend() {
  var plugins = [], len = arguments.length;
  while (len--) plugins[len] = arguments[len];
  var cls = this;
  for (var i2 = 0; i2 < plugins.length; i2++) {
    cls = plugins[i2](cls);
  }
  return cls;
};
Parser.parse = function parse2(input, options) {
  return new this(options, input).parse();
};
Parser.parseExpressionAt = function parseExpressionAt(input, pos, options) {
  var parser = new this(options, input, pos);
  parser.nextToken();
  return parser.parseExpression();
};
Parser.tokenizer = function tokenizer(input, options) {
  return new this(options, input);
};
Object.defineProperties(Parser.prototype, prototypeAccessors);
var pp$9 = Parser.prototype;
var literal = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
pp$9.strictDirective = function(start) {
  if (this.options.ecmaVersion < 5) {
    return false;
  }
  var skip = whitespaceRE(this.inModule);
  for (; ; ) {
    skip.lastIndex = start;
    start += skip.exec(this.input)[0].length;
    var match = literal.exec(this.input.slice(start));
    if (!match) {
      return false;
    }
    if ((match[1] || match[2]) === "use strict") {
      skip.lastIndex = start + match[0].length;
      var spaceAfter = skip.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
      var next2 = this.input.charAt(end);
      return end === this.input.length || next2 === ";" || next2 === "}" || lineBreak.test(spaceAfter[0]) && // After a line break, ++/-- start a new statement (ASI), while a
      // single + or - can continue the expression. Same for `in` /
      // `instanceof` vs an identifier that only looks like those keywords.
      !(/[(`.[/*%<>=,?^&]/.test(next2) || (next2 === "+" || next2 === "-") && this.input.charAt(end + 1) !== next2 || next2 === "!" && this.input.charAt(end + 1) === "=" || next2 === "i" && keywordOpAt(this, end));
    }
    start += match[0].length;
    skip.lastIndex = start;
    start += skip.exec(this.input)[0].length;
    if (this.input[start] === ";") {
      start++;
    }
  }
};
function keywordOpAt(parser, pos) {
  var end = pos + 1, stop = Math.min(parser.input.length, pos + 11);
  while (end < stop) {
    var ch = parser.fullCharCodeAt(end);
    if (!isIdentifierChar(ch, true)) {
      break;
    }
    end += ch <= 65535 ? 1 : 2;
  }
  if (parser.input.charCodeAt(end) === 92) {
    return false;
  }
  return end === pos + 2 && parser.input.slice(pos, end) === "in" || end === pos + 10 && parser.input.slice(pos, end) === "instanceof";
}
pp$9.eat = function(type) {
  if (this.type === type) {
    this.next();
    return true;
  } else {
    return false;
  }
};
pp$9.isContextual = function(name) {
  return this.type === types$1.name && this.value === name && !this.containsEsc;
};
pp$9.eatContextual = function(name) {
  if (!this.isContextual(name)) {
    return false;
  }
  this.next();
  return true;
};
pp$9.catchStackOverflow = function(f) {
  try {
    return f();
  } catch (e) {
    if (e instanceof Error && (/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message) || /\btoo much recursion\b/i.test(e.message))) {
      this.raise(this.start, "Not enough stack space to parse input");
    } else {
      throw e;
    }
  }
};
pp$9.expectContextual = function(name) {
  if (!this.eatContextual(name)) {
    this.unexpected();
  }
};
pp$9.canInsertSemicolon = function() {
  return this.type === types$1.eof || this.type === types$1.braceR || lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
};
pp$9.insertSemicolon = function() {
  if (this.canInsertSemicolon()) {
    if (this.options.onInsertedSemicolon) {
      this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc);
    }
    return true;
  }
};
pp$9.semicolon = function() {
  if (!this.eat(types$1.semi) && !this.insertSemicolon()) {
    this.unexpected();
  }
};
pp$9.afterTrailingComma = function(tokType, notNext) {
  if (this.type === tokType) {
    if (this.options.onTrailingComma) {
      this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc);
    }
    if (!notNext) {
      this.next();
    }
    return true;
  }
};
pp$9.expect = function(type) {
  this.eat(type) || this.unexpected();
};
pp$9.unexpected = function(pos) {
  this.raise(pos != null ? pos : this.start, "Unexpected token");
};
var DestructuringErrors = function DestructuringErrors2() {
  this.shorthandAssign = this.trailingComma = this.parenthesizedAssign = this.parenthesizedBind = this.doubleProto = -1;
};
pp$9.checkPatternErrors = function(refDestructuringErrors, isAssign) {
  if (!refDestructuringErrors) {
    return;
  }
  if (refDestructuringErrors.trailingComma > -1) {
    this.raiseRecoverable(refDestructuringErrors.trailingComma, "Comma is not permitted after the rest element");
  }
  var parens = isAssign ? refDestructuringErrors.parenthesizedAssign : refDestructuringErrors.parenthesizedBind;
  if (parens > -1) {
    this.raiseRecoverable(parens, isAssign ? "Assigning to rvalue" : "Parenthesized pattern");
  }
};
pp$9.checkExpressionErrors = function(refDestructuringErrors, andThrow) {
  if (!refDestructuringErrors) {
    return false;
  }
  var shorthandAssign = refDestructuringErrors.shorthandAssign;
  var doubleProto = refDestructuringErrors.doubleProto;
  if (!andThrow) {
    return shorthandAssign >= 0 || doubleProto >= 0;
  }
  if (shorthandAssign >= 0) {
    this.raise(shorthandAssign, "Shorthand property assignments are valid only in destructuring patterns");
  }
  if (doubleProto >= 0) {
    this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property");
  }
};
pp$9.checkYieldAwaitInDefaultParams = function() {
  if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos)) {
    this.raise(this.yieldPos, "Yield expression cannot be a default value");
  }
  if (this.awaitPos) {
    this.raise(this.awaitPos, "Await expression cannot be a default value");
  }
};
pp$9.isSimpleAssignTarget = function(expr) {
  if (expr.type === "ParenthesizedExpression") {
    return this.isSimpleAssignTarget(expr.expression);
  }
  return expr.type === "Identifier" || expr.type === "MemberExpression";
};
var pp$8 = Parser.prototype;
pp$8.parseTopLevel = function(node) {
  var exports$1 = /* @__PURE__ */ Object.create(null);
  if (!node.body) {
    node.body = [];
  }
  while (this.type !== types$1.eof) {
    var stmt = this.parseStatement(null, true, exports$1);
    node.body.push(stmt);
  }
  if (this.inModule) {
    for (var i2 = 0, list2 = Object.keys(this.undefinedExports); i2 < list2.length; i2 += 1) {
      var name = list2[i2];
      this.raiseRecoverable(this.undefinedExports[name].start, "Export '" + name + "' is not defined");
    }
  }
  this.adaptDirectivePrologue(node.body);
  this.next();
  node.sourceType = this.options.sourceType === "commonjs" ? "script" : this.options.sourceType;
  return this.finishNode(node, "Program");
};
var loopLabel = { kind: "loop" };
var switchLabel = { kind: "switch" };
pp$8.isLet = function(context) {
  if (this.options.ecmaVersion < 6 || !this.isContextual("let")) {
    return false;
  }
  var skipRE = whitespaceRE(this.inModule);
  skipRE.lastIndex = this.pos;
  var skip = skipRE.exec(this.input);
  var next2 = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next2);
  if (nextCh === 91 || nextCh === 92) {
    return true;
  }
  if (context) {
    return false;
  }
  if (nextCh === 123) {
    return true;
  }
  if (isIdentifierStart(nextCh)) {
    var start = next2;
    do {
      next2 += nextCh <= 65535 ? 1 : 2;
    } while (isIdentifierChar(nextCh = this.fullCharCodeAt(next2)));
    if (nextCh === 92) {
      return true;
    }
    var ident = this.input.slice(start, next2);
    if (!keywordRelationalOperator.test(ident)) {
      return true;
    }
  }
  return false;
};
pp$8.isAsyncFunction = function() {
  if (this.options.ecmaVersion < 8 || !this.isContextual("async")) {
    return false;
  }
  var skipRE = whitespaceRE(this.inModule);
  skipRE.lastIndex = this.pos;
  var skip = skipRE.exec(this.input);
  var next2 = this.pos + skip[0].length, after;
  return !lineBreak.test(this.input.slice(this.pos, next2)) && this.input.slice(next2, next2 + 8) === "function" && (next2 + 8 === this.input.length || !(isIdentifierChar(after = this.fullCharCodeAt(next2 + 8)) || after === 92));
};
pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
  if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using")) {
    return false;
  }
  var skipRE = whitespaceRE(this.inModule);
  skipRE.lastIndex = this.pos;
  var skip = skipRE.exec(this.input);
  var next2 = this.pos + skip[0].length;
  if (lineBreak.test(this.input.slice(this.pos, next2))) {
    return false;
  }
  if (isAwaitUsing) {
    var usingEndPos = next2 + 5, after;
    if (this.input.slice(next2, usingEndPos) !== "using" || usingEndPos === this.input.length || isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) || after === 92) {
      return false;
    }
    skipRE.lastIndex = usingEndPos;
    var skipAfterUsing = skipRE.exec(this.input);
    next2 = usingEndPos + skipAfterUsing[0].length;
    if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next2))) {
      return false;
    }
  }
  var ch = this.fullCharCodeAt(next2);
  if (!isIdentifierStart(ch) && ch !== 92) {
    return false;
  }
  var idStart = next2;
  do {
    next2 += ch <= 65535 ? 1 : 2;
  } while (isIdentifierChar(ch = this.fullCharCodeAt(next2)));
  if (ch === 92) {
    return true;
  }
  var id2 = this.input.slice(idStart, next2);
  if (keywordRelationalOperator.test(id2)) {
    return false;
  }
  if (isFor && !isAwaitUsing && id2 === "of") {
    skipRE.lastIndex = next2;
    var skipAfterOf = skipRE.exec(this.input);
    next2 = next2 + skipAfterOf[0].length;
    if (this.input.charCodeAt(next2) !== 61 || // Check for ==, === and => operators
    (ch = this.input.charCodeAt(next2 + 1)) === 61 || ch === 62) {
      return false;
    }
  }
  return true;
};
pp$8.isAwaitUsing = function(isFor) {
  return this.isUsingKeyword(true, isFor);
};
pp$8.isUsing = function(isFor) {
  return this.isUsingKeyword(false, isFor);
};
pp$8.parseStatement = function(context, topLevel, exports$1) {
  var starttype = this.type, node = this.startNode(), kind;
  this.statementStart = this.start;
  if (this.isLet(context)) {
    starttype = types$1._var;
    kind = "let";
  }
  switch (starttype) {
    case types$1._break:
    case types$1._continue:
      return this.parseBreakContinueStatement(node, starttype.keyword);
    case types$1._debugger:
      return this.parseDebuggerStatement(node);
    case types$1._do:
      return this.parseDoStatement(node);
    case types$1._for:
      return this.parseForStatement(node);
    case types$1._function:
      if (context && (this.strict || context !== "if" && context !== "label") && this.options.ecmaVersion >= 6) {
        this.unexpected();
      }
      return this.parseFunctionStatement(node, false, !context);
    case types$1._class:
      if (context) {
        this.unexpected();
      }
      return this.parseClass(node, true);
    case types$1._if:
      return this.parseIfStatement(node);
    case types$1._return:
      return this.parseReturnStatement(node);
    case types$1._switch:
      return this.parseSwitchStatement(node);
    case types$1._throw:
      return this.parseThrowStatement(node);
    case types$1._try:
      return this.parseTryStatement(node);
    case types$1._const:
    case types$1._var:
      kind = kind || this.value;
      if (context && kind !== "var") {
        this.unexpected();
      }
      return this.parseVarStatement(node, kind);
    case types$1._while:
      return this.parseWhileStatement(node);
    case types$1._with:
      return this.parseWithStatement(node);
    case types$1.braceL:
      return this.parseBlock(true, node);
    case types$1.semi:
      return this.parseEmptyStatement(node);
    case types$1._export:
    case types$1._import:
      if (this.options.ecmaVersion > 10 && starttype === types$1._import) {
        var skipRE = whitespaceRE(this.inModule);
        skipRE.lastIndex = this.pos;
        var skip = skipRE.exec(this.input);
        var next2 = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next2);
        if (nextCh === 40 || nextCh === 46) {
          return this.parseExpressionStatement(node, this.parseExpression());
        }
      }
      if (!this.options.allowImportExportEverywhere) {
        if (!topLevel) {
          this.raise(this.start, "'import' and 'export' may only appear at the top level");
        }
        if (!this.inModule) {
          this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'");
        }
      }
      return starttype === types$1._import ? this.parseImport(node) : this.parseExport(node, exports$1);
    // If the statement does not start with a statement keyword or a
    // brace, it's an ExpressionStatement or LabeledStatement. We
    // simply start parsing an expression, and afterwards, if the
    // next token is a colon and the expression was a simple
    // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction()) {
        if (context) {
          this.unexpected();
        }
        this.next();
        return this.parseFunctionStatement(node, true, !context);
      }
      var usingKind = this.isAwaitUsing(false) ? "await using" : this.isUsing(false) ? "using" : null;
      if (usingKind) {
        if (!this.allowUsing) {
          this.raise(this.start, "Using declaration cannot appear in the top level when source type is `script` or in the bare case statement");
        }
        if (context) {
          this.raise(this.start, "Using declaration is not allowed in single-statement positions");
        }
        if (usingKind === "await using") {
          if (!this.canAwait) {
            this.raise(this.start, "Await using cannot appear outside of async function");
          }
          this.next();
        }
        this.next();
        this.parseVar(node, false, usingKind);
        this.semicolon();
        return this.finishNode(node, "VariableDeclaration");
      }
      var maybeName = this.value, expr = this.parseExpression();
      if (starttype === types$1.name && expr.type === "Identifier" && this.eat(types$1.colon)) {
        return this.parseLabeledStatement(node, maybeName, expr, context);
      } else {
        return this.parseExpressionStatement(node, expr);
      }
  }
};
pp$8.parseBreakContinueStatement = function(node, keyword) {
  var isBreak = keyword === "break";
  this.next();
  if (this.eat(types$1.semi) || this.insertSemicolon()) {
    node.label = null;
  } else if (this.type !== types$1.name) {
    this.unexpected();
  } else {
    node.label = this.parseIdent(true);
    this.semicolon();
  }
  var i2 = 0;
  for (; i2 < this.labels.length; ++i2) {
    var lab = this.labels[i2];
    if (node.label == null || lab.name === node.label.name) {
      if (lab.kind != null && (isBreak || lab.kind === "loop")) {
        break;
      }
      if (node.label && isBreak) {
        break;
      }
    }
  }
  if (i2 === this.labels.length) {
    this.raise(node.start, "Unsyntactic " + keyword);
  }
  return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement");
};
pp$8.parseDebuggerStatement = function(node) {
  this.next();
  this.semicolon();
  return this.finishNode(node, "DebuggerStatement");
};
pp$8.parseDoStatement = function(node) {
  this.next();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("do");
  this.labels.pop();
  this.expect(types$1._while);
  node.test = this.parseParenExpression();
  if (this.options.ecmaVersion >= 6) {
    this.eat(types$1.semi);
  } else {
    this.semicolon();
  }
  return this.finishNode(node, "DoWhileStatement");
};
pp$8.parseForStatement = function(node) {
  this.next();
  var awaitAt = this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await") ? this.lastTokStart : -1;
  this.labels.push(loopLabel);
  this.enterScope(0);
  this.expect(types$1.parenL);
  if (this.type === types$1.semi) {
    if (awaitAt > -1) {
      this.unexpected(awaitAt);
    }
    return this.parseFor(node, null);
  }
  var isLet = this.isLet();
  if (this.type === types$1._var || this.type === types$1._const || isLet) {
    var init$1 = this.startNode(), kind = isLet ? "let" : this.value;
    this.next();
    this.parseVar(init$1, true, kind);
    this.finishNode(init$1, "VariableDeclaration");
    return this.parseForAfterInit(node, init$1, awaitAt);
  }
  var startsWithLet = this.isContextual("let"), isForOf = false;
  var usingKind = this.isUsing(true) ? "using" : this.isAwaitUsing(true) ? "await using" : null;
  if (usingKind) {
    var init$2 = this.startNode();
    this.next();
    if (usingKind === "await using") {
      if (!this.canAwait) {
        this.raise(this.start, "Await using cannot appear outside of async function");
      }
      this.next();
    }
    this.parseVar(init$2, true, usingKind);
    this.finishNode(init$2, "VariableDeclaration");
    return this.parseForAfterInit(node, init$2, awaitAt);
  }
  var containsEsc = this.containsEsc;
  var refDestructuringErrors = new DestructuringErrors();
  var initPos = this.start;
  var init = awaitAt > -1 ? this.parseExprSubscripts(refDestructuringErrors, "await") : this.parseExpression(true, refDestructuringErrors);
  if (this.type === types$1._in || (isForOf = this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
    if (awaitAt > -1) {
      if (this.type === types$1._in) {
        this.unexpected(awaitAt);
      }
      node.await = true;
    } else if (isForOf && this.options.ecmaVersion >= 8) {
      if (init.start === initPos && !containsEsc && init.type === "Identifier" && init.name === "async") {
        this.unexpected();
      } else if (this.options.ecmaVersion >= 9) {
        node.await = false;
      }
    }
    if (startsWithLet && isForOf) {
      this.raise(init.start, "The left-hand side of a for-of loop may not start with 'let'.");
    }
    this.toAssignable(init, false, refDestructuringErrors);
    this.checkLValPattern(init);
    return this.parseForIn(node, init);
  } else {
    this.checkExpressionErrors(refDestructuringErrors, true);
  }
  if (awaitAt > -1) {
    this.unexpected(awaitAt);
  }
  return this.parseFor(node, init);
};
pp$8.parseForAfterInit = function(node, init, awaitAt) {
  if ((this.type === types$1._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) && init.declarations.length === 1) {
    if (this.type === types$1._in) {
      if ((init.kind === "using" || init.kind === "await using") && !init.declarations[0].init) {
        this.raise(this.start, "Using declaration is not allowed in for-in loops");
      }
      if (this.options.ecmaVersion >= 9 && awaitAt > -1) {
        this.unexpected(awaitAt);
      }
    } else if (this.options.ecmaVersion >= 9) {
      node.await = awaitAt > -1;
    }
    return this.parseForIn(node, init);
  }
  if (awaitAt > -1) {
    this.unexpected(awaitAt);
  }
  return this.parseFor(node, init);
};
pp$8.parseFunctionStatement = function(node, isAsync, declarationPosition) {
  this.next();
  return this.parseFunction(node, FUNC_STATEMENT | (declarationPosition ? 0 : FUNC_HANGING_STATEMENT), false, isAsync);
};
pp$8.parseIfStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  node.consequent = this.parseStatement("if");
  node.alternate = this.eat(types$1._else) ? this.parseStatement("if") : null;
  return this.finishNode(node, "IfStatement");
};
pp$8.parseReturnStatement = function(node) {
  if (!this.allowReturn) {
    this.raise(this.start, "'return' outside of function");
  }
  this.next();
  if (this.eat(types$1.semi) || this.insertSemicolon()) {
    node.argument = null;
  } else {
    node.argument = this.parseExpression();
    this.semicolon();
  }
  return this.finishNode(node, "ReturnStatement");
};
pp$8.parseSwitchStatement = function(node) {
  this.next();
  node.discriminant = this.parseParenExpression();
  node.cases = [];
  this.expect(types$1.braceL);
  this.labels.push(switchLabel);
  this.enterScope(SCOPE_SWITCH);
  var cur;
  for (var sawDefault = false; this.type !== types$1.braceR; ) {
    if (this.type === types$1._case || this.type === types$1._default) {
      var isCase = this.type === types$1._case;
      if (cur) {
        this.finishNode(cur, "SwitchCase");
      }
      node.cases.push(cur = this.startNode());
      cur.consequent = [];
      this.next();
      if (isCase) {
        cur.test = this.parseExpression();
      } else {
        if (sawDefault) {
          this.raiseRecoverable(this.lastTokStart, "Multiple default clauses");
        }
        sawDefault = true;
        cur.test = null;
      }
      this.expect(types$1.colon);
    } else {
      if (!cur) {
        this.unexpected();
      }
      cur.consequent.push(this.parseStatement(null));
    }
  }
  this.exitScope();
  if (cur) {
    this.finishNode(cur, "SwitchCase");
  }
  this.next();
  this.labels.pop();
  return this.finishNode(node, "SwitchStatement");
};
pp$8.parseThrowStatement = function(node) {
  this.next();
  if (lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) {
    this.raise(this.lastTokEnd, "Illegal newline after throw");
  }
  node.argument = this.parseExpression();
  this.semicolon();
  return this.finishNode(node, "ThrowStatement");
};
var empty$1 = [];
pp$8.parseCatchClauseParam = function() {
  var param = this.parseBindingAtom();
  var simple2 = param.type === "Identifier";
  this.enterScope(simple2 ? SCOPE_SIMPLE_CATCH : 0);
  this.checkLValPattern(param, simple2 ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
  this.expect(types$1.parenR);
  return param;
};
pp$8.parseTryStatement = function(node) {
  this.next();
  node.block = this.parseBlock();
  node.handler = null;
  if (this.type === types$1._catch) {
    var clause = this.startNode();
    this.next();
    if (this.eat(types$1.parenL)) {
      clause.param = this.parseCatchClauseParam();
    } else {
      if (this.options.ecmaVersion < 10) {
        this.unexpected();
      }
      clause.param = null;
      this.enterScope(0);
    }
    clause.body = this.parseBlock(false);
    this.exitScope();
    node.handler = this.finishNode(clause, "CatchClause");
  }
  node.finalizer = this.eat(types$1._finally) ? this.parseBlock() : null;
  if (!node.handler && !node.finalizer) {
    this.raise(node.start, "Missing catch or finally clause");
  }
  return this.finishNode(node, "TryStatement");
};
pp$8.parseVarStatement = function(node, kind, allowMissingInitializer) {
  this.next();
  this.parseVar(node, false, kind, allowMissingInitializer);
  this.semicolon();
  return this.finishNode(node, "VariableDeclaration");
};
pp$8.parseWhileStatement = function(node) {
  this.next();
  node.test = this.parseParenExpression();
  this.labels.push(loopLabel);
  node.body = this.parseStatement("while");
  this.labels.pop();
  return this.finishNode(node, "WhileStatement");
};
pp$8.parseWithStatement = function(node) {
  if (this.strict) {
    this.raise(this.start, "'with' in strict mode");
  }
  this.next();
  node.object = this.parseParenExpression();
  node.body = this.parseStatement("with");
  return this.finishNode(node, "WithStatement");
};
pp$8.parseEmptyStatement = function(node) {
  this.next();
  return this.finishNode(node, "EmptyStatement");
};
pp$8.parseLabeledStatement = function(node, maybeName, expr, context) {
  for (var i$1 = 0, list2 = this.labels; i$1 < list2.length; i$1 += 1) {
    var label2 = list2[i$1];
    if (label2.name === maybeName) {
      this.raise(expr.start, "Label '" + maybeName + "' is already declared");
    }
  }
  var kind = this.type.isLoop ? "loop" : this.type === types$1._switch ? "switch" : null;
  for (var i2 = this.labels.length - 1; i2 >= 0; i2--) {
    var label$1 = this.labels[i2];
    if (label$1.statementStart === node.start) {
      label$1.statementStart = this.start;
      label$1.kind = kind;
    } else {
      break;
    }
  }
  this.labels.push({ name: maybeName, kind, statementStart: this.start });
  node.body = this.parseStatement(context ? context.indexOf("label") === -1 ? context + "label" : context : "label");
  this.labels.pop();
  node.label = expr;
  return this.finishNode(node, "LabeledStatement");
};
pp$8.parseExpressionStatement = function(node, expr) {
  node.expression = expr;
  this.semicolon();
  return this.finishNode(node, "ExpressionStatement");
};
pp$8.parseBlock = function(createNewLexicalScope, node, exitStrict) {
  if (createNewLexicalScope === void 0) createNewLexicalScope = true;
  if (node === void 0) node = this.startNode();
  node.body = [];
  this.expect(types$1.braceL);
  if (createNewLexicalScope) {
    this.enterScope(0);
  }
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  if (exitStrict) {
    this.strict = false;
  }
  this.next();
  if (createNewLexicalScope) {
    this.exitScope();
  }
  return this.finishNode(node, "BlockStatement");
};
pp$8.parseFor = function(node, init) {
  node.init = init;
  this.expect(types$1.semi);
  node.test = this.type === types$1.semi ? null : this.parseExpression();
  this.expect(types$1.semi);
  node.update = this.type === types$1.parenR ? null : this.parseExpression();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, "ForStatement");
};
pp$8.parseForIn = function(node, init) {
  var isForIn = this.type === types$1._in;
  this.next();
  if (init.type === "VariableDeclaration" && init.declarations[0].init != null && (!isForIn || this.options.ecmaVersion < 8 || this.strict || init.kind !== "var" || init.declarations[0].id.type !== "Identifier")) {
    this.raise(
      init.start,
      (isForIn ? "for-in" : "for-of") + " loop variable declaration may not have an initializer"
    );
  }
  node.left = init;
  node.right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
  this.expect(types$1.parenR);
  node.body = this.parseStatement("for");
  this.exitScope();
  this.labels.pop();
  return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement");
};
pp$8.parseVar = function(node, isFor, kind, allowMissingInitializer) {
  node.declarations = [];
  node.kind = kind;
  for (; ; ) {
    var decl = this.startNode();
    this.parseVarId(decl, kind);
    if (this.eat(types$1.eq)) {
      decl.init = this.parseMaybeAssign(isFor);
    } else if (!allowMissingInitializer && (kind === "const" || kind === "using" || kind === "await using" || decl.id.type !== "Identifier") && !(isFor && (this.type === types$1._in || this.options.ecmaVersion >= 6 && this.isContextual("of")))) {
      this.raise(this.lastTokEnd, decl.id.type !== "Identifier" ? "Complex binding patterns require an initialization value" : "Missing initializer in " + kind + " declaration");
    } else {
      decl.init = null;
    }
    node.declarations.push(this.finishNode(decl, "VariableDeclarator"));
    if (!this.eat(types$1.comma)) {
      break;
    }
  }
  return node;
};
pp$8.parseVarId = function(decl, kind) {
  decl.id = kind === "using" || kind === "await using" ? this.parseIdent() : this.parseBindingAtom();
  this.checkLValPattern(decl.id, kind === "var" ? BIND_VAR : BIND_LEXICAL, false);
};
var FUNC_STATEMENT = 1;
var FUNC_HANGING_STATEMENT = 2;
var FUNC_NULLABLE_ID = 4;
pp$8.parseFunction = function(node, statement, allowExpressionBody, isAsync, forInit) {
  this.initFunction(node);
  if (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !isAsync) {
    if (this.type === types$1.star && statement & FUNC_HANGING_STATEMENT) {
      this.unexpected();
    }
    node.generator = this.eat(types$1.star);
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  if (statement & FUNC_STATEMENT) {
    node.id = statement & FUNC_NULLABLE_ID && this.type !== types$1.name ? null : this.parseIdent();
    if (node.id && !(statement & FUNC_HANGING_STATEMENT)) {
      this.checkLValSimple(node.id, this.strict || node.generator || node.async ? this.treatFunctionsAsVar ? BIND_VAR : BIND_LEXICAL : BIND_FUNCTION);
    }
  }
  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(node.async, node.generator));
  if (!(statement & FUNC_STATEMENT)) {
    node.id = this.type === types$1.name ? this.parseIdent() : null;
  }
  this.parseFunctionParams(node);
  this.parseFunctionBody(node, allowExpressionBody, false, forInit);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, statement & FUNC_STATEMENT ? "FunctionDeclaration" : "FunctionExpression");
};
pp$8.parseFunctionParams = function(node) {
  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
};
pp$8.parseClass = function(node, isStatement) {
  this.next();
  var oldStrict = this.strict;
  this.strict = true;
  this.parseClassId(node, isStatement);
  this.parseClassSuper(node);
  var privateNameMap = this.enterClassBody();
  var classBody = this.startNode();
  var hadConstructor = false;
  classBody.body = [];
  this.expect(types$1.braceL);
  while (this.type !== types$1.braceR) {
    var element = this.parseClassElement(node.superClass !== null);
    if (element) {
      classBody.body.push(element);
      if (element.type === "MethodDefinition" && element.kind === "constructor") {
        if (hadConstructor) {
          this.raiseRecoverable(element.start, "Duplicate constructor in the same class");
        }
        hadConstructor = true;
      } else if (element.key && element.key.type === "PrivateIdentifier" && isPrivateNameConflicted(privateNameMap, element)) {
        this.raiseRecoverable(element.key.start, "Identifier '#" + element.key.name + "' has already been declared");
      }
    }
  }
  this.strict = oldStrict;
  this.next();
  node.body = this.finishNode(classBody, "ClassBody");
  this.exitClassBody();
  return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression");
};
pp$8.parseClassElement = function(constructorAllowsSuper) {
  if (this.eat(types$1.semi)) {
    return null;
  }
  var ecmaVersion2 = this.options.ecmaVersion;
  var node = this.startNode();
  var keyName = "";
  var isGenerator = false;
  var isAsync = false;
  var kind = "method";
  var isStatic = false;
  if (this.eatContextual("static")) {
    if (ecmaVersion2 >= 13 && this.eat(types$1.braceL)) {
      this.parseClassStaticBlock(node);
      return node;
    }
    if (this.isClassElementNameStart() || this.type === types$1.star) {
      isStatic = true;
    } else {
      keyName = "static";
    }
  }
  node.static = isStatic;
  if (!keyName && ecmaVersion2 >= 8 && this.eatContextual("async")) {
    if ((this.isClassElementNameStart() || this.type === types$1.star) && !this.canInsertSemicolon()) {
      isAsync = true;
    } else {
      keyName = "async";
    }
  }
  if (!keyName && (ecmaVersion2 >= 9 || !isAsync) && this.eat(types$1.star)) {
    isGenerator = true;
  }
  if (!keyName && !isAsync && !isGenerator) {
    var lastValue = this.value;
    if (this.eatContextual("get") || this.eatContextual("set")) {
      if (this.isClassElementNameStart()) {
        kind = lastValue;
      } else {
        keyName = lastValue;
      }
    }
  }
  if (keyName) {
    node.computed = false;
    node.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc);
    node.key.name = keyName;
    this.finishNode(node.key, "Identifier");
  } else {
    this.parseClassElementName(node);
  }
  if (ecmaVersion2 < 13 || this.type === types$1.parenL || kind !== "method" || isGenerator || isAsync) {
    var isConstructor = !node.static && checkKeyName(node, "constructor");
    var allowsDirectSuper = isConstructor && constructorAllowsSuper;
    if (isConstructor && kind !== "method") {
      this.raise(node.key.start, "Constructor can't have get/set modifier");
    }
    node.kind = isConstructor ? "constructor" : kind;
    this.parseClassMethod(node, isGenerator, isAsync, allowsDirectSuper);
  } else {
    this.parseClassField(node);
  }
  return node;
};
pp$8.isClassElementNameStart = function() {
  return this.type === types$1.name || this.type === types$1.privateId || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword;
};
pp$8.parseClassElementName = function(element) {
  if (this.type === types$1.privateId) {
    if (this.value === "constructor") {
      this.raise(this.start, "Classes can't have an element named '#constructor'");
    }
    element.computed = false;
    element.key = this.parsePrivateIdent();
  } else {
    this.parsePropertyName(element);
  }
};
pp$8.parseClassMethod = function(method, isGenerator, isAsync, allowsDirectSuper) {
  var key = method.key;
  if (method.kind === "constructor") {
    if (isGenerator) {
      this.raise(key.start, "Constructor can't be a generator");
    }
    if (isAsync) {
      this.raise(key.start, "Constructor can't be an async method");
    }
  } else if (method.static && checkKeyName(method, "prototype")) {
    this.raise(key.start, "Classes may not have a static property named prototype");
  }
  var value = method.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);
  if (method.kind === "get" && value.params.length !== 0) {
    this.raiseRecoverable(value.start, "getter should have no params");
  }
  if (method.kind === "set" && value.params.length !== 1) {
    this.raiseRecoverable(value.start, "setter should have exactly one param");
  }
  if (method.kind === "set" && value.params[0].type === "RestElement") {
    this.raiseRecoverable(value.params[0].start, "Setter cannot use rest params");
  }
  return this.finishNode(method, "MethodDefinition");
};
pp$8.parseClassField = function(field) {
  if (checkKeyName(field, "constructor")) {
    this.raise(field.key.start, "Classes can't have a field named 'constructor'");
  } else if (field.static && checkKeyName(field, "prototype")) {
    this.raise(field.key.start, "Classes can't have a static field named 'prototype'");
  }
  if (this.eat(types$1.eq)) {
    this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
    field.value = this.parseMaybeAssign();
    this.exitScope();
  } else {
    field.value = null;
  }
  this.semicolon();
  return this.finishNode(field, "PropertyDefinition");
};
pp$8.parseClassStaticBlock = function(node) {
  node.body = [];
  var oldLabels = this.labels;
  this.labels = [];
  this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
  while (this.type !== types$1.braceR) {
    var stmt = this.parseStatement(null);
    node.body.push(stmt);
  }
  this.next();
  this.exitScope();
  this.labels = oldLabels;
  return this.finishNode(node, "StaticBlock");
};
pp$8.parseClassId = function(node, isStatement) {
  if (this.type === types$1.name) {
    node.id = this.parseIdent();
    if (isStatement) {
      this.checkLValSimple(node.id, BIND_LEXICAL, false);
    } else if (this.strict && this.reservedWordsStrictBind.test(node.id.name)) {
      this.raiseRecoverable(node.id.start, "Binding " + node.id.name + " in strict mode");
    }
  } else {
    if (isStatement === true) {
      this.unexpected();
    }
    node.id = null;
  }
};
pp$8.parseClassSuper = function(node) {
  node.superClass = this.eat(types$1._extends) ? this.parseExprSubscripts(null, false) : null;
};
pp$8.enterClassBody = function() {
  var element = { declared: /* @__PURE__ */ Object.create(null), used: [] };
  this.privateNameStack.push(element);
  return element.declared;
};
pp$8.exitClassBody = function() {
  var ref2 = this.privateNameStack.pop();
  var declared = ref2.declared;
  var used = ref2.used;
  if (!this.options.checkPrivateFields) {
    return;
  }
  var len = this.privateNameStack.length;
  var parent = len === 0 ? null : this.privateNameStack[len - 1];
  for (var i2 = 0; i2 < used.length; ++i2) {
    var id2 = used[i2];
    if (!hasOwn(declared, id2.name)) {
      if (parent) {
        parent.used.push(id2);
      } else {
        this.raiseRecoverable(id2.start, "Private field '#" + id2.name + "' must be declared in an enclosing class");
      }
    }
  }
};
function isPrivateNameConflicted(privateNameMap, element) {
  var name = element.key.name;
  var curr = privateNameMap[name];
  var next2 = "true";
  if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
    next2 = (element.static ? "s" : "i") + element.kind;
  }
  if (curr === "iget" && next2 === "iset" || curr === "iset" && next2 === "iget" || curr === "sget" && next2 === "sset" || curr === "sset" && next2 === "sget") {
    privateNameMap[name] = "true";
    return false;
  } else if (!curr) {
    privateNameMap[name] = next2;
    return false;
  } else {
    return true;
  }
}
function checkKeyName(node, name) {
  var computed = node.computed;
  var key = node.key;
  return !computed && (key.type === "Identifier" && key.name === name || key.type === "Literal" && key.value === name);
}
pp$8.parseExportAllDeclaration = function(node, exports$1) {
  if (this.options.ecmaVersion >= 11) {
    if (this.eatContextual("as")) {
      node.exported = this.parseModuleExportName();
      this.checkExport(exports$1, node.exported, this.lastTokStart);
    } else {
      node.exported = null;
    }
  }
  this.expectContextual("from");
  if (this.type !== types$1.string) {
    this.unexpected();
  }
  node.source = this.parseExprAtom();
  if (this.options.ecmaVersion >= 16) {
    node.attributes = this.parseWithClause();
  }
  this.semicolon();
  return this.finishNode(node, "ExportAllDeclaration");
};
pp$8.parseExport = function(node, exports$1) {
  this.next();
  if (this.eat(types$1.star)) {
    return this.parseExportAllDeclaration(node, exports$1);
  }
  if (this.eat(types$1._default)) {
    this.checkExport(exports$1, "default", this.lastTokStart);
    node.declaration = this.parseExportDefaultDeclaration();
    return this.finishNode(node, "ExportDefaultDeclaration");
  }
  if (this.shouldParseExportStatement()) {
    node.declaration = this.parseExportDeclaration(node);
    if (node.declaration.type === "VariableDeclaration") {
      this.checkVariableExport(exports$1, node.declaration.declarations);
    } else {
      this.checkExport(exports$1, node.declaration.id, node.declaration.id.start);
    }
    node.specifiers = [];
    node.source = null;
    if (this.options.ecmaVersion >= 16) {
      node.attributes = [];
    }
  } else {
    node.declaration = null;
    node.specifiers = this.parseExportSpecifiers(exports$1);
    if (this.eatContextual("from")) {
      if (this.type !== types$1.string) {
        this.unexpected();
      }
      node.source = this.parseExprAtom();
      if (this.options.ecmaVersion >= 16) {
        node.attributes = this.parseWithClause();
      }
    } else {
      for (var i2 = 0, list2 = node.specifiers; i2 < list2.length; i2 += 1) {
        var spec = list2[i2];
        this.checkUnreserved(spec.local);
        this.checkLocalExport(spec.local);
        if (spec.local.type === "Literal") {
          this.raise(spec.local.start, "A string literal cannot be used as an exported binding without `from`.");
        }
      }
      node.source = null;
      if (this.options.ecmaVersion >= 16) {
        node.attributes = [];
      }
    }
    this.semicolon();
  }
  return this.finishNode(node, "ExportNamedDeclaration");
};
pp$8.parseExportDeclaration = function(node) {
  return this.parseStatement(null);
};
pp$8.parseExportDefaultDeclaration = function() {
  var isAsync;
  if (this.type === types$1._function || (isAsync = this.isAsyncFunction())) {
    var fNode = this.startNode();
    this.next();
    if (isAsync) {
      this.next();
    }
    return this.parseFunction(fNode, FUNC_STATEMENT | FUNC_NULLABLE_ID, false, isAsync);
  } else if (this.type === types$1._class) {
    var cNode = this.startNode();
    return this.parseClass(cNode, "nullableID");
  } else {
    var declaration = this.parseMaybeAssign();
    this.semicolon();
    return declaration;
  }
};
pp$8.checkExport = function(exports$1, name, pos) {
  if (!exports$1) {
    return;
  }
  if (typeof name !== "string") {
    name = name.type === "Identifier" ? name.name : name.value;
  }
  if (hasOwn(exports$1, name)) {
    this.raiseRecoverable(pos, "Duplicate export '" + name + "'");
  }
  exports$1[name] = true;
};
pp$8.checkPatternExport = function(exports$1, pat) {
  var type = pat.type;
  if (type === "Identifier") {
    this.checkExport(exports$1, pat, pat.start);
  } else if (type === "ObjectPattern") {
    for (var i2 = 0, list2 = pat.properties; i2 < list2.length; i2 += 1) {
      var prop = list2[i2];
      this.checkPatternExport(exports$1, prop);
    }
  } else if (type === "ArrayPattern") {
    for (var i$1 = 0, list$1 = pat.elements; i$1 < list$1.length; i$1 += 1) {
      var elt = list$1[i$1];
      if (elt) {
        this.checkPatternExport(exports$1, elt);
      }
    }
  } else if (type === "Property") {
    this.checkPatternExport(exports$1, pat.value);
  } else if (type === "AssignmentPattern") {
    this.checkPatternExport(exports$1, pat.left);
  } else if (type === "RestElement") {
    this.checkPatternExport(exports$1, pat.argument);
  }
};
pp$8.checkVariableExport = function(exports$1, decls) {
  if (!exports$1) {
    return;
  }
  for (var i2 = 0, list2 = decls; i2 < list2.length; i2 += 1) {
    var decl = list2[i2];
    this.checkPatternExport(exports$1, decl.id);
  }
};
pp$8.shouldParseExportStatement = function() {
  return this.type.keyword === "var" || this.type.keyword === "const" || this.type.keyword === "class" || this.type.keyword === "function" || this.isLet() || this.isAsyncFunction();
};
pp$8.parseExportSpecifier = function(exports$1) {
  var node = this.startNode();
  node.local = this.parseModuleExportName();
  node.exported = this.eatContextual("as") ? this.parseModuleExportName() : node.local;
  this.checkExport(
    exports$1,
    node.exported,
    node.exported.start
  );
  return this.finishNode(node, "ExportSpecifier");
};
pp$8.parseExportSpecifiers = function(exports$1) {
  var nodes = [], first = true;
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    nodes.push(this.parseExportSpecifier(exports$1));
  }
  return nodes;
};
pp$8.parseImport = function(node) {
  this.next();
  if (this.type === types$1.string) {
    node.specifiers = empty$1;
    node.source = this.parseExprAtom();
  } else {
    node.specifiers = this.parseImportSpecifiers();
    this.expectContextual("from");
    node.source = this.type === types$1.string ? this.parseExprAtom() : this.unexpected();
  }
  if (this.options.ecmaVersion >= 16) {
    node.attributes = this.parseWithClause();
  }
  this.semicolon();
  return this.finishNode(node, "ImportDeclaration");
};
pp$8.parseImportSpecifier = function() {
  var node = this.startNode();
  node.imported = this.parseModuleExportName();
  if (this.eatContextual("as")) {
    node.local = this.parseIdent();
  } else {
    this.checkUnreserved(node.imported);
    node.local = node.imported;
  }
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportSpecifier");
};
pp$8.parseImportDefaultSpecifier = function() {
  var node = this.startNode();
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportDefaultSpecifier");
};
pp$8.parseImportNamespaceSpecifier = function() {
  var node = this.startNode();
  this.next();
  this.expectContextual("as");
  node.local = this.parseIdent();
  this.checkLValSimple(node.local, BIND_LEXICAL);
  return this.finishNode(node, "ImportNamespaceSpecifier");
};
pp$8.parseImportSpecifiers = function() {
  var nodes = [], first = true;
  if (this.type === types$1.name) {
    nodes.push(this.parseImportDefaultSpecifier());
    if (!this.eat(types$1.comma)) {
      return nodes;
    }
  }
  if (this.type === types$1.star) {
    nodes.push(this.parseImportNamespaceSpecifier());
    return nodes;
  }
  this.expect(types$1.braceL);
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    nodes.push(this.parseImportSpecifier());
  }
  return nodes;
};
pp$8.parseWithClause = function() {
  var nodes = [];
  if (!this.eat(types$1._with)) {
    return nodes;
  }
  this.expect(types$1.braceL);
  var attributeKeys = {};
  var first = true;
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    var attr = this.parseImportAttribute();
    var keyName = attr.key.type === "Identifier" ? attr.key.name : attr.key.value;
    if (hasOwn(attributeKeys, keyName)) {
      this.raiseRecoverable(attr.key.start, "Duplicate attribute key '" + keyName + "'");
    }
    attributeKeys[keyName] = true;
    nodes.push(attr);
  }
  return nodes;
};
pp$8.parseImportAttribute = function() {
  var node = this.startNode();
  node.key = this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
  this.expect(types$1.colon);
  if (this.type !== types$1.string) {
    this.unexpected();
  }
  node.value = this.parseExprAtom();
  return this.finishNode(node, "ImportAttribute");
};
pp$8.parseModuleExportName = function() {
  if (this.options.ecmaVersion >= 13 && this.type === types$1.string) {
    var stringLiteral = this.parseLiteral(this.value);
    if (loneSurrogate.test(stringLiteral.value)) {
      this.raise(stringLiteral.start, "An export name cannot include a lone surrogate.");
    }
    return stringLiteral;
  }
  return this.parseIdent(true);
};
pp$8.adaptDirectivePrologue = function(statements) {
  for (var i2 = 0; i2 < statements.length && this.isDirectiveCandidate(statements[i2]); ++i2) {
    statements[i2].directive = statements[i2].expression.raw.slice(1, -1);
  }
};
pp$8.isDirectiveCandidate = function(statement) {
  return this.options.ecmaVersion >= 5 && statement.type === "ExpressionStatement" && statement.expression.type === "Literal" && typeof statement.expression.value === "string" && // Reject parenthesized strings.
  (this.input[statement.start] === '"' || this.input[statement.start] === "'");
};
var pp$7 = Parser.prototype;
pp$7.toAssignable = function(node, isBinding, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 6 && node) {
    switch (node.type) {
      case "Identifier":
        if (this.inAsync && node.name === "await") {
          this.raise(node.start, "Cannot use 'await' as identifier inside an async function");
        }
        break;
      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break;
      case "ObjectExpression":
        node.type = "ObjectPattern";
        if (refDestructuringErrors) {
          this.checkPatternErrors(refDestructuringErrors, true);
        }
        for (var i2 = 0, list2 = node.properties; i2 < list2.length; i2 += 1) {
          var prop = list2[i2];
          this.toAssignable(prop, isBinding);
          if (prop.type === "RestElement" && (prop.argument.type === "ArrayPattern" || prop.argument.type === "ObjectPattern")) {
            this.raise(prop.argument.start, "Unexpected token");
          }
        }
        break;
      case "Property":
        if (node.kind !== "init") {
          this.raise(node.key.start, "Object pattern can't contain getter or setter");
        }
        this.toAssignable(node.value, isBinding);
        break;
      case "ArrayExpression":
        node.type = "ArrayPattern";
        if (refDestructuringErrors) {
          this.checkPatternErrors(refDestructuringErrors, true);
        }
        this.toAssignableList(node.elements, isBinding);
        break;
      case "SpreadElement":
        node.type = "RestElement";
        this.toAssignable(node.argument, isBinding);
        if (node.argument.type === "AssignmentPattern") {
          this.raise(node.argument.start, "Rest elements cannot have a default value");
        }
        break;
      case "AssignmentExpression":
        if (node.operator !== "=") {
          this.raise(node.left.end, "Only '=' operator can be used for specifying default value.");
        }
        node.type = "AssignmentPattern";
        delete node.operator;
        this.toAssignable(node.left, isBinding);
        break;
      case "ParenthesizedExpression":
        this.toAssignable(node.expression, isBinding, refDestructuringErrors);
        break;
      case "ChainExpression":
        this.raiseRecoverable(node.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        if (!isBinding) {
          break;
        }
      default:
        this.raise(node.start, "Assigning to rvalue");
    }
  } else if (refDestructuringErrors) {
    this.checkPatternErrors(refDestructuringErrors, true);
  }
  return node;
};
pp$7.toAssignableList = function(exprList, isBinding) {
  var end = exprList.length;
  for (var i2 = 0; i2 < end; i2++) {
    var elt = exprList[i2];
    if (elt) {
      this.toAssignable(elt, isBinding);
    }
  }
  if (end) {
    var last2 = exprList[end - 1];
    if (this.options.ecmaVersion === 6 && isBinding && last2 && last2.type === "RestElement" && last2.argument.type !== "Identifier") {
      this.unexpected(last2.argument.start);
    }
  }
  return exprList;
};
pp$7.parseSpread = function(refDestructuringErrors) {
  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeAssign(false, refDestructuringErrors);
  return this.finishNode(node, "SpreadElement");
};
pp$7.parseRestBinding = function() {
  var node = this.startNode();
  this.next();
  if (this.options.ecmaVersion === 6 && this.type !== types$1.name) {
    this.unexpected();
  }
  node.argument = this.parseBindingAtom();
  return this.finishNode(node, "RestElement");
};
pp$7.parseBindingAtom = function() {
  if (this.options.ecmaVersion >= 6) {
    switch (this.type) {
      case types$1.bracketL:
        var node = this.startNode();
        this.next();
        node.elements = this.parseBindingList(types$1.bracketR, true, true);
        return this.finishNode(node, "ArrayPattern");
      case types$1.braceL:
        return this.parseObj(true);
    }
  }
  return this.parseIdent();
};
pp$7.parseBindingList = function(close, allowEmpty, allowTrailingComma, allowModifiers) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (first) {
      first = false;
    } else {
      this.expect(types$1.comma);
    }
    if (allowEmpty && this.type === types$1.comma) {
      elts.push(null);
    } else if (allowTrailingComma && this.afterTrailingComma(close)) {
      break;
    } else if (this.type === types$1.ellipsis) {
      var rest2 = this.parseRestBinding();
      this.parseBindingListItem(rest2);
      elts.push(rest2);
      if (this.type === types$1.comma) {
        this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
      }
      this.expect(close);
      break;
    } else {
      elts.push(this.parseAssignableListItem(allowModifiers));
    }
  }
  return elts;
};
pp$7.parseAssignableListItem = function(allowModifiers) {
  var elem = this.parseMaybeDefault(this.start, this.startLoc);
  this.parseBindingListItem(elem);
  return elem;
};
pp$7.parseBindingListItem = function(param) {
  return param;
};
pp$7.parseMaybeDefault = function(startPos, startLoc, left2) {
  left2 = left2 || this.parseBindingAtom();
  if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) {
    return left2;
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left2;
  node.right = this.parseMaybeAssign();
  return this.finishNode(node, "AssignmentPattern");
};
pp$7.checkLValSimple = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  var isBind = bindingType !== BIND_NONE;
  switch (expr.type) {
    case "Identifier":
      if (this.strict && this.reservedWordsStrictBind.test(expr.name)) {
        this.raiseRecoverable(expr.start, (isBind ? "Binding " : "Assigning to ") + expr.name + " in strict mode");
      }
      if (isBind) {
        if (bindingType === BIND_LEXICAL && expr.name === "let") {
          this.raiseRecoverable(expr.start, "let is disallowed as a lexically bound name");
        }
        if (checkClashes) {
          if (hasOwn(checkClashes, expr.name)) {
            this.raiseRecoverable(expr.start, "Argument name clash");
          }
          checkClashes[expr.name] = true;
        }
        if (bindingType !== BIND_OUTSIDE) {
          this.declareName(expr.name, bindingType, expr.start);
        }
      }
      break;
    case "ChainExpression":
      this.raiseRecoverable(expr.start, "Optional chaining cannot appear in left-hand side");
      break;
    case "MemberExpression":
      if (isBind) {
        this.raiseRecoverable(expr.start, "Binding member expression");
      }
      break;
    case "ParenthesizedExpression":
      if (isBind) {
        this.raiseRecoverable(expr.start, "Binding parenthesized expression");
      }
      return this.checkLValSimple(expr.expression, bindingType, checkClashes);
    default:
      this.raise(expr.start, (isBind ? "Binding" : "Assigning to") + " rvalue");
  }
};
pp$7.checkLValPattern = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  switch (expr.type) {
    case "ObjectPattern":
      for (var i2 = 0, list2 = expr.properties; i2 < list2.length; i2 += 1) {
        var prop = list2[i2];
        this.checkLValInnerPattern(prop, bindingType, checkClashes);
      }
      break;
    case "ArrayPattern":
      for (var i$1 = 0, list$1 = expr.elements; i$1 < list$1.length; i$1 += 1) {
        var elem = list$1[i$1];
        if (elem) {
          this.checkLValInnerPattern(elem, bindingType, checkClashes);
        }
      }
      break;
    default:
      this.checkLValSimple(expr, bindingType, checkClashes);
  }
};
pp$7.checkLValInnerPattern = function(expr, bindingType, checkClashes) {
  if (bindingType === void 0) bindingType = BIND_NONE;
  switch (expr.type) {
    case "Property":
      this.checkLValInnerPattern(expr.value, bindingType, checkClashes);
      break;
    case "AssignmentPattern":
      this.checkLValPattern(expr.left, bindingType, checkClashes);
      break;
    case "RestElement":
      this.checkLValPattern(expr.argument, bindingType, checkClashes);
      break;
    default:
      this.checkLValPattern(expr, bindingType, checkClashes);
  }
};
var TokContext = function TokContext2(token, isExpr, preserveSpace, override, generator) {
  this.token = token;
  this.isExpr = !!isExpr;
  this.preserveSpace = !!preserveSpace;
  this.override = override;
  this.generator = !!generator;
};
var types = {
  b_stat: new TokContext("{", false),
  b_expr: new TokContext("{", true),
  b_tmpl: new TokContext("${", false),
  p_stat: new TokContext("(", false),
  p_expr: new TokContext("(", true),
  q_tmpl: new TokContext("`", true, true, function(p) {
    return p.tryReadTemplateToken();
  }),
  f_stat: new TokContext("function", false),
  f_expr: new TokContext("function", true),
  f_expr_gen: new TokContext("function", true, false, null, true),
  f_gen: new TokContext("function", false, false, null, true)
};
var pp$6 = Parser.prototype;
pp$6.initialContext = function() {
  return [types.b_stat];
};
pp$6.curContext = function() {
  return this.context[this.context.length - 1];
};
pp$6.braceIsBlock = function(prevType) {
  var parent = this.curContext();
  if (parent === types.f_expr || parent === types.f_stat) {
    return true;
  }
  if (prevType === types$1.colon && (parent === types.b_stat || parent === types.b_expr)) {
    return !parent.isExpr;
  }
  if (prevType === types$1._return || prevType === types$1.name && this.exprAllowed) {
    return lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
  }
  if (prevType === types$1._else || prevType === types$1.semi || prevType === types$1.eof || prevType === types$1.parenR || prevType === types$1.arrow) {
    return true;
  }
  if (prevType === types$1.braceL) {
    return parent === types.b_stat;
  }
  if (prevType === types$1._var || prevType === types$1._const || prevType === types$1.name) {
    return false;
  }
  return !this.exprAllowed;
};
pp$6.inGeneratorContext = function() {
  for (var i2 = this.context.length - 1; i2 >= 1; i2--) {
    var context = this.context[i2];
    if (context.token === "function") {
      return context.generator;
    }
  }
  return false;
};
pp$6.updateContext = function(prevType) {
  var update, type = this.type;
  if (type.keyword && (prevType === types$1.dot || prevType === types$1.questionDot)) {
    this.exprAllowed = false;
  } else if (update = type.updateContext) {
    update.call(this, prevType);
  } else {
    this.exprAllowed = type.beforeExpr;
  }
};
pp$6.overrideContext = function(tokenCtx) {
  if (this.curContext() !== tokenCtx) {
    this.context[this.context.length - 1] = tokenCtx;
  }
};
types$1.parenR.updateContext = types$1.braceR.updateContext = function() {
  if (this.context.length === 1) {
    this.exprAllowed = true;
    return;
  }
  var out = this.context.pop();
  if (out === types.b_stat && this.curContext().token === "function") {
    out = this.context.pop();
  }
  this.exprAllowed = !out.isExpr;
};
types$1.braceL.updateContext = function(prevType) {
  this.context.push(this.braceIsBlock(prevType) ? types.b_stat : types.b_expr);
  this.exprAllowed = true;
};
types$1.dollarBraceL.updateContext = function() {
  this.context.push(types.b_tmpl);
  this.exprAllowed = true;
};
types$1.parenL.updateContext = function(prevType) {
  var statementParens = prevType === types$1._if || prevType === types$1._for || prevType === types$1._with || prevType === types$1._while;
  this.context.push(statementParens ? types.p_stat : types.p_expr);
  this.exprAllowed = true;
};
types$1.incDec.updateContext = function() {
};
types$1._function.updateContext = types$1._class.updateContext = function(prevType) {
  if (prevType.beforeExpr && prevType !== types$1._else && !(prevType === types$1.semi && this.curContext() !== types.p_stat) && !(prevType === types$1._return && lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) && !((prevType === types$1.colon || prevType === types$1.braceL) && this.curContext() === types.b_stat)) {
    this.context.push(types.f_expr);
  } else {
    this.context.push(types.f_stat);
  }
  this.exprAllowed = false;
};
types$1.colon.updateContext = function() {
  if (this.curContext().token === "function") {
    this.context.pop();
  }
  this.exprAllowed = true;
};
types$1.backQuote.updateContext = function() {
  if (this.curContext() === types.q_tmpl) {
    this.context.pop();
  } else {
    this.context.push(types.q_tmpl);
  }
  this.exprAllowed = false;
};
types$1.star.updateContext = function(prevType) {
  if (prevType === types$1._function) {
    var index = this.context.length - 1;
    if (this.context[index] === types.f_expr) {
      this.context[index] = types.f_expr_gen;
    } else {
      this.context[index] = types.f_gen;
    }
  }
  this.exprAllowed = true;
};
types$1.name.updateContext = function(prevType) {
  var allowed = false;
  if (this.options.ecmaVersion >= 6 && (prevType !== types$1.dot && prevType !== types$1.questionDot)) {
    if (this.value === "of" && !this.exprAllowed || this.value === "yield" && this.inGeneratorContext()) {
      allowed = true;
    }
  }
  this.exprAllowed = allowed;
};
var pp$5 = Parser.prototype;
pp$5.checkPropClash = function(prop, propHash, refDestructuringErrors) {
  if (this.options.ecmaVersion >= 9 && prop.type === "SpreadElement") {
    return;
  }
  if (this.options.ecmaVersion >= 6 && (prop.computed || prop.method || prop.shorthand)) {
    return;
  }
  var key = prop.key;
  var name;
  switch (key.type) {
    case "Identifier":
      name = key.name;
      break;
    case "Literal":
      name = String(key.value);
      break;
    default:
      return;
  }
  var kind = prop.kind;
  if (this.options.ecmaVersion >= 6) {
    if (name === "__proto__" && kind === "init") {
      if (propHash.proto) {
        if (refDestructuringErrors) {
          if (refDestructuringErrors.doubleProto < 0) {
            refDestructuringErrors.doubleProto = key.start;
          }
        } else {
          this.raiseRecoverable(key.start, "Redefinition of __proto__ property");
        }
      }
      propHash.proto = true;
    }
    return;
  }
  name = "$" + name;
  var other = propHash[name];
  if (other) {
    var redefinition;
    if (kind === "init") {
      redefinition = this.strict && other.init || other.get || other.set;
    } else {
      redefinition = other.init || other[kind];
    }
    if (redefinition) {
      this.raiseRecoverable(key.start, "Redefinition of property");
    }
  } else {
    other = propHash[name] = {
      init: false,
      get: false,
      set: false
    };
  }
  other[kind] = true;
};
pp$5.parseExpression = function(forInit, refDestructuringErrors) {
  var this$1$1 = this;
  return this.catchStackOverflow(function() {
    var startPos = this$1$1.start, startLoc = this$1$1.startLoc;
    var expr = this$1$1.parseMaybeAssign(forInit, refDestructuringErrors);
    if (this$1$1.type === types$1.comma) {
      var node = this$1$1.startNodeAt(startPos, startLoc);
      node.expressions = [expr];
      while (this$1$1.eat(types$1.comma)) {
        node.expressions.push(this$1$1.parseMaybeAssign(forInit, refDestructuringErrors));
      }
      return this$1$1.finishNode(node, "SequenceExpression");
    }
    return expr;
  });
};
pp$5.parseMaybeAssign = function(forInit, refDestructuringErrors, afterLeftParse) {
  if (this.isContextual("yield")) {
    if (this.inGenerator) {
      return this.parseYield(forInit);
    } else {
      this.exprAllowed = false;
    }
  }
  var ownDestructuringErrors = false, oldParenAssign = -1, oldTrailingComma = -1, oldDoubleProto = -1;
  if (refDestructuringErrors) {
    oldParenAssign = refDestructuringErrors.parenthesizedAssign;
    oldTrailingComma = refDestructuringErrors.trailingComma;
    oldDoubleProto = refDestructuringErrors.doubleProto;
    refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
  } else {
    refDestructuringErrors = new DestructuringErrors();
    ownDestructuringErrors = true;
  }
  var startPos = this.start, startLoc = this.startLoc;
  if (this.type === types$1.parenL || this.type === types$1.name) {
    this.potentialArrowAt = this.start;
    this.potentialArrowInForAwait = forInit === "await";
  }
  var left2 = this.parseMaybeConditional(forInit, refDestructuringErrors);
  if (afterLeftParse) {
    left2 = afterLeftParse.call(this, left2, startPos, startLoc);
  }
  if (this.type.isAssign) {
    var node = this.startNodeAt(startPos, startLoc);
    node.operator = this.value;
    if (this.type === types$1.eq) {
      left2 = this.toAssignable(left2, false, refDestructuringErrors);
    }
    if (!ownDestructuringErrors) {
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
      if (refDestructuringErrors.shorthandAssign >= left2.start) {
        refDestructuringErrors.shorthandAssign = -1;
      }
      if (refDestructuringErrors.doubleProto >= left2.start) {
        refDestructuringErrors.doubleProto = -1;
      }
    }
    if (this.type === types$1.eq) {
      this.checkLValPattern(left2);
    } else {
      this.checkLValSimple(left2);
    }
    node.left = left2;
    this.next();
    node.right = this.parseMaybeAssign(forInit);
    if (oldDoubleProto > -1) {
      refDestructuringErrors.doubleProto = oldDoubleProto;
    }
    if (oldTrailingComma > -1) {
      refDestructuringErrors.trailingComma = oldTrailingComma;
    }
    if (oldParenAssign > -1) {
      refDestructuringErrors.parenthesizedAssign = oldParenAssign;
    }
    return this.finishNode(node, "AssignmentExpression");
  } else {
    if (ownDestructuringErrors) {
      this.checkExpressionErrors(refDestructuringErrors, true);
    }
  }
  if (oldParenAssign > -1) {
    refDestructuringErrors.parenthesizedAssign = oldParenAssign;
  }
  if (oldTrailingComma > -1) {
    refDestructuringErrors.trailingComma = oldTrailingComma;
  }
  return left2;
};
pp$5.parseMaybeConditional = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseExprOps(forInit, refDestructuringErrors);
  if (this.checkExpressionErrors(refDestructuringErrors)) {
    return expr;
  }
  if (!(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.question)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.test = expr;
    node.consequent = this.parseMaybeAssign();
    this.expect(types$1.colon);
    node.alternate = this.parseMaybeAssign(forInit);
    return this.finishNode(node, "ConditionalExpression");
  }
  return expr;
};
pp$5.parseExprOps = function(forInit, refDestructuringErrors) {
  var startPos = this.start, startLoc = this.startLoc;
  var expr = this.parseMaybeUnary(refDestructuringErrors, false, false, forInit);
  if (this.checkExpressionErrors(refDestructuringErrors)) {
    return expr;
  }
  return expr.start === startPos && expr.type === "ArrowFunctionExpression" ? expr : this.parseExprOp(expr, startPos, startLoc, -1, forInit);
};
pp$5.parseExprOp = function(left2, leftStartPos, leftStartLoc, minPrec, forInit) {
  var prec = this.type.binop;
  if (prec != null && (!forInit || this.type !== types$1._in)) {
    if (prec > minPrec) {
      var logical = this.type === types$1.logicalOR || this.type === types$1.logicalAND;
      var coalesce = this.type === types$1.coalesce;
      if (coalesce) {
        prec = types$1.logicalAND.binop;
      }
      var op2 = this.value;
      this.next();
      var startPos = this.start, startLoc = this.startLoc;
      var right = this.parseExprOp(this.parseMaybeUnary(null, false, false, forInit), startPos, startLoc, prec, forInit);
      var node = this.buildBinary(leftStartPos, leftStartLoc, left2, right, op2, logical || coalesce);
      if (logical && this.type === types$1.coalesce || coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND)) {
        this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
      }
      return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit);
    }
  }
  return left2;
};
pp$5.buildBinary = function(startPos, startLoc, left2, right, op2, logical) {
  if (right.type === "PrivateIdentifier") {
    this.raise(right.start, "Private identifier can only be left side of binary expression");
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left2;
  node.operator = op2;
  node.right = right;
  return this.finishNode(node, logical ? "LogicalExpression" : "BinaryExpression");
};
pp$5.parseMaybeUnary = function(refDestructuringErrors, sawUnary, incDec, forInit) {
  var startPos = this.start, startLoc = this.startLoc, expr;
  if (this.isContextual("await") && this.canAwait) {
    expr = this.parseAwait(forInit);
    sawUnary = true;
  } else if (this.type.prefix) {
    var node = this.startNode(), update = this.type === types$1.incDec;
    node.operator = this.value;
    node.prefix = true;
    this.next();
    node.argument = this.parseMaybeUnary(null, true, update, forInit);
    this.checkExpressionErrors(refDestructuringErrors, true);
    if (update) {
      this.checkLValSimple(node.argument);
    } else if (this.strict && node.operator === "delete" && isLocalVariableAccess(node.argument)) {
      this.raiseRecoverable(node.start, "Deleting local variable in strict mode");
    } else if (node.operator === "delete" && isPrivateFieldAccess(node.argument)) {
      this.raiseRecoverable(node.start, "Private fields can not be deleted");
    } else {
      sawUnary = true;
    }
    expr = this.finishNode(node, update ? "UpdateExpression" : "UnaryExpression");
  } else if (!sawUnary && this.type === types$1.privateId) {
    if ((forInit || this.privateNameStack.length === 0) && this.options.checkPrivateFields) {
      this.unexpected();
    }
    expr = this.parsePrivateIdent();
    if (this.type !== types$1._in) {
      this.unexpected();
    }
  } else {
    expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
    if (this.checkExpressionErrors(refDestructuringErrors)) {
      return expr;
    }
    while (this.type.postfix && !this.canInsertSemicolon()) {
      var node$1 = this.startNodeAt(startPos, startLoc);
      node$1.operator = this.value;
      node$1.prefix = false;
      node$1.argument = expr;
      this.checkLValSimple(expr);
      this.next();
      expr = this.finishNode(node$1, "UpdateExpression");
    }
  }
  if (!incDec && !(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.starstar)) {
    if (sawUnary) {
      this.unexpected(this.lastTokStart);
    } else {
      return this.buildBinary(startPos, startLoc, expr, this.parseMaybeUnary(null, false, false, forInit), "**", false);
    }
  } else {
    return expr;
  }
};
function isLocalVariableAccess(node) {
  return node.type === "Identifier" || node.type === "ParenthesizedExpression" && isLocalVariableAccess(node.expression);
}
function isPrivateFieldAccess(node) {
  return node.type === "MemberExpression" && node.property.type === "PrivateIdentifier" || node.type === "ChainExpression" && isPrivateFieldAccess(node.expression) || node.type === "ParenthesizedExpression" && isPrivateFieldAccess(node.expression);
}
pp$5.parseExprSubscripts = function(refDestructuringErrors, forInit) {
  var startPos = this.start, startLoc = this.startLoc;
  var oldDoubleProto = -1, oldShorthandAssign = -1;
  if (refDestructuringErrors) {
    oldDoubleProto = refDestructuringErrors.doubleProto;
    oldShorthandAssign = refDestructuringErrors.shorthandAssign;
    refDestructuringErrors.doubleProto = refDestructuringErrors.shorthandAssign = -1;
  }
  var expr = this.parseExprAtom(refDestructuringErrors, forInit);
  if (expr.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")") {
    return expr;
  }
  var result = this.parseSubscripts(expr, startPos, startLoc, false, forInit);
  if (refDestructuringErrors) {
    if (result.end > expr.end) {
      this.checkExpressionErrors(refDestructuringErrors, true);
      if (refDestructuringErrors.parenthesizedAssign >= result.start) {
        refDestructuringErrors.parenthesizedAssign = -1;
      }
      if (refDestructuringErrors.parenthesizedBind >= result.start) {
        refDestructuringErrors.parenthesizedBind = -1;
      }
      if (refDestructuringErrors.trailingComma >= result.start) {
        refDestructuringErrors.trailingComma = -1;
      }
    }
    if (oldDoubleProto > -1) {
      refDestructuringErrors.doubleProto = oldDoubleProto;
    }
    if (oldShorthandAssign > -1) {
      refDestructuringErrors.shorthandAssign = oldShorthandAssign;
    }
  }
  return result;
};
pp$5.parseSubscripts = function(base, startPos, startLoc, noCalls, forInit) {
  var maybeAsyncArrow = this.options.ecmaVersion >= 8 && base.type === "Identifier" && base.name === "async" && this.lastTokEnd === base.end && !this.canInsertSemicolon() && base.end - base.start === 5 && this.potentialArrowAt === base.start;
  var optionalChained = false;
  while (true) {
    var element = this.parseSubscript(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit);
    if (element.optional) {
      optionalChained = true;
    }
    if (element.end === base.end || element.type === "ArrowFunctionExpression") {
      if (optionalChained) {
        var chainNode = this.startNodeAt(startPos, startLoc);
        chainNode.expression = element;
        element = this.finishNode(chainNode, "ChainExpression");
      }
      return element;
    }
    base = element;
    maybeAsyncArrow = false;
  }
};
pp$5.shouldParseAsyncArrow = function() {
  return !this.canInsertSemicolon() && this.eat(types$1.arrow);
};
pp$5.parseSubscriptAsyncArrow = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, true, forInit);
};
pp$5.parseSubscript = function(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit) {
  var optionalSupported = this.options.ecmaVersion >= 11;
  var optional = optionalSupported && this.eat(types$1.questionDot);
  if (noCalls && optional) {
    this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions");
  }
  var computed = this.eat(types$1.bracketL);
  if (computed || optional && this.type !== types$1.parenL && this.type !== types$1.backQuote || this.eat(types$1.dot)) {
    var node = this.startNodeAt(startPos, startLoc);
    node.object = base;
    if (computed) {
      node.property = this.parseExpression();
      this.expect(types$1.bracketR);
    } else if (this.type === types$1.privateId && base.type !== "Super") {
      node.property = this.parsePrivateIdent();
    } else {
      node.property = this.parseIdent(this.options.allowReserved !== "never");
    }
    node.computed = !!computed;
    if (optionalSupported) {
      node.optional = optional;
    }
    base = this.finishNode(node, "MemberExpression");
  } else if (!noCalls && this.eat(types$1.parenL)) {
    var refDestructuringErrors = new DestructuringErrors(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    var exprList = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false, refDestructuringErrors);
    if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      if (this.awaitIdentPos > 0) {
        this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function");
      }
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      this.awaitIdentPos = oldAwaitIdentPos;
      return this.parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit);
    }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;
    this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;
    var node$1 = this.startNodeAt(startPos, startLoc);
    node$1.callee = base;
    node$1.arguments = exprList;
    if (optionalSupported) {
      node$1.optional = optional;
    }
    base = this.finishNode(node$1, "CallExpression");
  } else if (this.type === types$1.backQuote) {
    if (optional || optionalChained) {
      this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
    }
    var node$2 = this.startNodeAt(startPos, startLoc);
    node$2.tag = base;
    node$2.quasi = this.parseTemplate({ isTagged: true });
    base = this.finishNode(node$2, "TaggedTemplateExpression");
  }
  return base;
};
pp$5.parseExprAtom = function(refDestructuringErrors, forInit, forNew) {
  if (this.type === types$1.slash) {
    this.readRegexp();
  }
  var node, canBeArrow = this.potentialArrowAt === this.start;
  switch (this.type) {
    case types$1._super:
      if (!this.allowSuper) {
        this.raise(this.start, "'super' keyword outside a method");
      }
      node = this.startNode();
      this.next();
      if (this.type === types$1.parenL && !this.allowDirectSuper) {
        this.raise(node.start, "super() call outside constructor of a subclass");
      }
      if (this.type !== types$1.dot && this.type !== types$1.bracketL && this.type !== types$1.parenL) {
        this.unexpected();
      }
      return this.finishNode(node, "Super");
    case types$1._this:
      node = this.startNode();
      this.next();
      return this.finishNode(node, "ThisExpression");
    case types$1.name:
      var startPos = this.start, startLoc = this.startLoc, containsEsc = this.containsEsc;
      var id2 = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id2.name === "async" && !this.canInsertSemicolon() && this.type === types$1._function) {
        this.overrideContext(types.f_expr);
        this.next();
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit);
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow)) {
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id2], false, forInit);
        }
        if (this.options.ecmaVersion >= 8 && id2.name === "async" && this.type === types$1.name && !containsEsc && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id2 = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow)) {
            this.unexpected();
          }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id2], true, forInit);
        }
      }
      return id2;
    case types$1.regexp:
      var value = this.value;
      node = this.parseLiteral(value.value);
      node.regex = { pattern: value.pattern, flags: value.flags };
      return node;
    case types$1.num:
    case types$1.string:
      return this.parseLiteral(this.value);
    case types$1._null:
    case types$1._true:
    case types$1._false:
      node = this.startNode();
      node.value = this.type === types$1._null ? null : this.type === types$1._true;
      node.raw = this.type.keyword;
      this.next();
      return this.finishNode(node, "Literal");
    case types$1.parenL:
      var start = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
      if (refDestructuringErrors) {
        if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr)) {
          refDestructuringErrors.parenthesizedAssign = start;
        }
        if (refDestructuringErrors.parenthesizedBind < 0) {
          refDestructuringErrors.parenthesizedBind = start;
        }
      }
      return expr;
    case types$1.bracketL:
      node = this.startNode();
      this.next();
      node.elements = this.parseExprList(types$1.bracketR, true, true, refDestructuringErrors);
      return this.finishNode(node, "ArrayExpression");
    case types$1.braceL:
      this.overrideContext(types.b_expr);
      return this.parseObj(false, refDestructuringErrors);
    case types$1._function:
      node = this.startNode();
      this.next();
      return this.parseFunction(node, 0);
    case types$1._class:
      return this.parseClass(this.startNode(), false);
    case types$1._new:
      return this.parseNew();
    case types$1.backQuote:
      return this.parseTemplate();
    case types$1._import:
      if (this.options.ecmaVersion >= 11) {
        return this.parseExprImport(forNew);
      } else {
        return this.unexpected();
      }
    default:
      return this.parseExprAtomDefault();
  }
};
pp$5.parseExprAtomDefault = function() {
  this.unexpected();
};
pp$5.parseExprImport = function(forNew) {
  var node = this.startNode();
  if (this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword import");
  }
  this.next();
  if (this.type === types$1.parenL && !forNew) {
    return this.parseDynamicImport(node);
  } else if (this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "import";
    node.meta = this.finishNode(meta, "Identifier");
    return this.parseImportMeta(node);
  } else {
    this.unexpected();
  }
};
pp$5.parseDynamicImport = function(node) {
  this.next();
  node.source = this.parseMaybeAssign();
  if (this.options.ecmaVersion >= 16) {
    if (!this.eat(types$1.parenR)) {
      this.expect(types$1.comma);
      if (!this.afterTrailingComma(types$1.parenR)) {
        node.options = this.parseMaybeAssign();
        if (!this.eat(types$1.parenR)) {
          this.expect(types$1.comma);
          if (!this.afterTrailingComma(types$1.parenR)) {
            this.unexpected();
          }
        }
      } else {
        node.options = null;
      }
    } else {
      node.options = null;
    }
  } else {
    if (!this.eat(types$1.parenR)) {
      var errorPos = this.start;
      if (this.eat(types$1.comma) && this.eat(types$1.parenR)) {
        this.raiseRecoverable(errorPos, "Trailing comma is not allowed in import()");
      } else {
        this.unexpected(errorPos);
      }
    }
  }
  return this.finishNode(node, "ImportExpression");
};
pp$5.parseImportMeta = function(node) {
  this.next();
  var containsEsc = this.containsEsc;
  node.property = this.parseIdent(true);
  if (node.property.name !== "meta") {
    this.raiseRecoverable(node.property.start, "The only valid meta property for import is 'import.meta'");
  }
  if (containsEsc) {
    this.raiseRecoverable(node.start, "'import.meta' must not contain escaped characters");
  }
  if (this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere) {
    this.raiseRecoverable(node.start, "Cannot use 'import.meta' outside a module");
  }
  return this.finishNode(node, "MetaProperty");
};
pp$5.parseLiteral = function(value) {
  var node = this.startNode();
  node.value = value;
  node.raw = this.input.slice(this.start, this.end);
  if (node.raw.charCodeAt(node.raw.length - 1) === 110) {
    node.bigint = node.value != null ? node.value.toString() : node.raw.slice(0, -1).replace(/_/g, "");
  }
  this.next();
  return this.finishNode(node, "Literal");
};
pp$5.parseParenExpression = function() {
  this.expect(types$1.parenL);
  var val = this.parseExpression();
  this.expect(types$1.parenR);
  return val;
};
pp$5.shouldParseArrow = function(exprList) {
  return !this.canInsertSemicolon();
};
pp$5.parseParenAndDistinguishExpression = function(canBeArrow, forInit) {
  var startPos = this.start, startLoc = this.startLoc, val, allowTrailingComma = this.options.ecmaVersion >= 8;
  if (this.options.ecmaVersion >= 6) {
    this.next();
    var innerStartPos = this.start, innerStartLoc = this.startLoc;
    var exprList = [], first = true, lastIsComma = false;
    var refDestructuringErrors = new DestructuringErrors(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, spreadStart;
    this.yieldPos = 0;
    this.awaitPos = 0;
    while (this.type !== types$1.parenR) {
      first ? first = false : this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(types$1.parenR, true)) {
        lastIsComma = true;
        break;
      } else if (this.type === types$1.ellipsis) {
        spreadStart = this.start;
        exprList.push(this.parseParenItem(this.parseRestBinding()));
        if (this.type === types$1.comma) {
          this.raiseRecoverable(
            this.start,
            "Comma is not permitted after the rest element"
          );
        }
        break;
      } else {
        exprList.push(this.parseMaybeAssign(false, refDestructuringErrors, this.parseParenItem));
      }
    }
    var innerEndPos = this.lastTokEnd, innerEndLoc = this.lastTokEndLoc;
    this.expect(types$1.parenR);
    if (canBeArrow && this.shouldParseArrow(exprList) && this.eat(types$1.arrow)) {
      this.checkPatternErrors(refDestructuringErrors, false);
      this.checkYieldAwaitInDefaultParams();
      this.yieldPos = oldYieldPos;
      this.awaitPos = oldAwaitPos;
      return this.parseParenArrowList(startPos, startLoc, exprList, forInit);
    }
    if (!exprList.length || lastIsComma) {
      this.unexpected(this.lastTokStart);
    }
    if (spreadStart) {
      this.unexpected(spreadStart);
    }
    this.checkExpressionErrors(refDestructuringErrors, true);
    this.yieldPos = oldYieldPos || this.yieldPos;
    this.awaitPos = oldAwaitPos || this.awaitPos;
    if (exprList.length > 1) {
      val = this.startNodeAt(innerStartPos, innerStartLoc);
      val.expressions = exprList;
      this.finishNodeAt(val, "SequenceExpression", innerEndPos, innerEndLoc);
    } else {
      val = exprList[0];
    }
  } else {
    val = this.parseParenExpression();
  }
  if (this.options.preserveParens) {
    var par = this.startNodeAt(startPos, startLoc);
    par.expression = val;
    return this.finishNode(par, "ParenthesizedExpression");
  } else {
    return val;
  }
};
pp$5.parseParenItem = function(item) {
  return item;
};
pp$5.parseParenArrowList = function(startPos, startLoc, exprList, forInit) {
  return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, false, forInit);
};
var empty = [];
pp$5.parseNew = function() {
  if (this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword new");
  }
  var node = this.startNode();
  this.next();
  if (this.options.ecmaVersion >= 6 && this.type === types$1.dot) {
    var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
    meta.name = "new";
    node.meta = this.finishNode(meta, "Identifier");
    this.next();
    var containsEsc = this.containsEsc;
    node.property = this.parseIdent(true);
    if (node.property.name !== "target") {
      this.raiseRecoverable(node.property.start, "The only valid meta property for new is 'new.target'");
    }
    if (containsEsc) {
      this.raiseRecoverable(node.start, "'new.target' must not contain escaped characters");
    }
    if (!this.allowNewDotTarget) {
      this.raiseRecoverable(node.start, "'new.target' can only be used in functions and class static block");
    }
    return this.finishNode(node, "MetaProperty");
  }
  var startPos = this.start, startLoc = this.startLoc;
  node.callee = this.parseSubscripts(this.parseExprAtom(null, false, true), startPos, startLoc, true, false);
  if (node.callee.type === "Super") {
    this.raiseRecoverable(startPos, "Invalid use of 'super'");
  }
  if (this.eat(types$1.parenL)) {
    node.arguments = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false);
  } else {
    node.arguments = empty;
  }
  return this.finishNode(node, "NewExpression");
};
pp$5.parseTemplateElement = function(ref2) {
  var isTagged = ref2.isTagged;
  var elem = this.startNode();
  if (this.type === types$1.invalidTemplate) {
    if (!isTagged) {
      this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal");
    }
    elem.value = {
      raw: this.value.replace(/\r\n?/g, "\n"),
      cooked: null
    };
  } else {
    elem.value = {
      raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
      cooked: this.value
    };
  }
  this.next();
  elem.tail = this.type === types$1.backQuote;
  return this.finishNode(elem, "TemplateElement");
};
pp$5.parseTemplate = function(ref2) {
  if (ref2 === void 0) ref2 = {};
  var isTagged = ref2.isTagged;
  if (isTagged === void 0) isTagged = false;
  var node = this.startNode();
  this.next();
  node.expressions = [];
  var curElt = this.parseTemplateElement({ isTagged });
  node.quasis = [curElt];
  while (!curElt.tail) {
    if (this.type === types$1.eof) {
      this.raise(this.pos, "Unterminated template literal");
    }
    this.expect(types$1.dollarBraceL);
    node.expressions.push(this.parseExpression());
    this.expect(types$1.braceR);
    node.quasis.push(curElt = this.parseTemplateElement({ isTagged }));
  }
  this.next();
  return this.finishNode(node, "TemplateLiteral");
};
pp$5.isAsyncProp = function(prop) {
  return !prop.computed && prop.key.type === "Identifier" && prop.key.name === "async" && (this.type === types$1.name || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword || this.options.ecmaVersion >= 9 && this.type === types$1.star) && !lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
};
pp$5.parseObj = function(isPattern, refDestructuringErrors) {
  var node = this.startNode(), first = true, propHash = {};
  node.properties = [];
  this.next();
  while (!this.eat(types$1.braceR)) {
    if (!first) {
      this.expect(types$1.comma);
      if (this.options.ecmaVersion >= 5 && this.afterTrailingComma(types$1.braceR)) {
        break;
      }
    } else {
      first = false;
    }
    var prop = this.parseProperty(isPattern, refDestructuringErrors);
    if (!isPattern) {
      this.checkPropClash(prop, propHash, refDestructuringErrors);
    }
    node.properties.push(prop);
  }
  return this.finishNode(node, isPattern ? "ObjectPattern" : "ObjectExpression");
};
pp$5.parseProperty = function(isPattern, refDestructuringErrors) {
  var prop = this.startNode(), isGenerator, isAsync, startPos, startLoc;
  if (this.options.ecmaVersion >= 9 && this.eat(types$1.ellipsis)) {
    if (isPattern) {
      prop.argument = this.parseIdent(false);
      if (this.type === types$1.comma) {
        this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
      }
      return this.finishNode(prop, "RestElement");
    }
    prop.argument = this.parseMaybeAssign(false, refDestructuringErrors);
    if (this.type === types$1.comma && refDestructuringErrors && refDestructuringErrors.trailingComma < 0) {
      refDestructuringErrors.trailingComma = this.start;
    }
    return this.finishNode(prop, "SpreadElement");
  }
  if (this.options.ecmaVersion >= 6) {
    prop.method = false;
    prop.shorthand = false;
    if (isPattern || refDestructuringErrors) {
      startPos = this.start;
      startLoc = this.startLoc;
    }
    if (!isPattern) {
      isGenerator = this.eat(types$1.star);
    }
  }
  var containsEsc = this.containsEsc;
  this.parsePropertyName(prop);
  if (!isPattern && !containsEsc && this.options.ecmaVersion >= 8 && !isGenerator && this.isAsyncProp(prop)) {
    isAsync = true;
    isGenerator = this.options.ecmaVersion >= 9 && this.eat(types$1.star);
    this.parsePropertyName(prop);
  } else {
    isAsync = false;
  }
  this.parsePropertyValue(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc);
  return this.finishNode(prop, "Property");
};
pp$5.parseGetterSetter = function(prop) {
  var kind = prop.key.name;
  this.parsePropertyName(prop);
  prop.value = this.parseMethod(false);
  prop.kind = kind;
  var paramCount = prop.kind === "get" ? 0 : 1;
  if (prop.value.params.length !== paramCount) {
    var start = prop.value.start;
    if (prop.kind === "get") {
      this.raiseRecoverable(start, "getter should have no params");
    } else {
      this.raiseRecoverable(start, "setter should have exactly one param");
    }
  } else {
    if (prop.kind === "set" && prop.value.params[0].type === "RestElement") {
      this.raiseRecoverable(prop.value.params[0].start, "Setter cannot use rest params");
    }
  }
};
pp$5.parsePropertyValue = function(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc) {
  if ((isGenerator || isAsync) && this.type === types$1.colon) {
    this.unexpected();
  }
  if (this.eat(types$1.colon)) {
    prop.value = isPattern ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(false, refDestructuringErrors);
    prop.kind = "init";
  } else if (this.options.ecmaVersion >= 6 && this.type === types$1.parenL) {
    if (isPattern) {
      this.unexpected();
    }
    prop.method = true;
    prop.value = this.parseMethod(isGenerator, isAsync);
    prop.kind = "init";
  } else if (!isPattern && !containsEsc && this.options.ecmaVersion >= 5 && !prop.computed && prop.key.type === "Identifier" && (prop.key.name === "get" || prop.key.name === "set") && (this.type !== types$1.comma && this.type !== types$1.braceR && this.type !== types$1.eq)) {
    if (isGenerator || isAsync) {
      this.unexpected();
    }
    this.parseGetterSetter(prop);
  } else if (this.options.ecmaVersion >= 6 && !prop.computed && prop.key.type === "Identifier") {
    if (isGenerator || isAsync) {
      this.unexpected();
    }
    this.checkUnreserved(prop.key);
    if (prop.key.name === "await" && !this.awaitIdentPos) {
      this.awaitIdentPos = startPos;
    }
    if (isPattern) {
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else if (this.type === types$1.eq && refDestructuringErrors) {
      if (refDestructuringErrors.shorthandAssign < 0) {
        refDestructuringErrors.shorthandAssign = this.start;
      }
      prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
    } else {
      prop.value = this.copyNode(prop.key);
    }
    prop.kind = "init";
    prop.shorthand = true;
  } else {
    this.unexpected();
  }
};
pp$5.parsePropertyName = function(prop) {
  if (this.options.ecmaVersion >= 6) {
    if (this.eat(types$1.bracketL)) {
      prop.computed = true;
      prop.key = this.parseMaybeAssign();
      this.expect(types$1.bracketR);
      return prop.key;
    } else {
      prop.computed = false;
    }
  }
  return prop.key = this.type === types$1.num || this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
};
pp$5.initFunction = function(node) {
  node.id = null;
  if (this.options.ecmaVersion >= 6) {
    node.generator = node.expression = false;
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = false;
  }
};
pp$5.parseMethod = function(isGenerator, isAsync, allowDirectSuper) {
  var node = this.startNode(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.initFunction(node);
  if (this.options.ecmaVersion >= 6) {
    node.generator = isGenerator;
  }
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  this.enterScope(functionFlags(isAsync, node.generator) | SCOPE_SUPER | (allowDirectSuper ? SCOPE_DIRECT_SUPER : 0));
  this.expect(types$1.parenL);
  node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
  this.checkYieldAwaitInDefaultParams();
  this.parseFunctionBody(node, false, true, false);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "FunctionExpression");
};
pp$5.parseArrowExpression = function(node, params, isAsync, forInit) {
  var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
  this.enterScope(functionFlags(isAsync, false) | SCOPE_ARROW);
  this.initFunction(node);
  if (this.options.ecmaVersion >= 8) {
    node.async = !!isAsync;
  }
  this.yieldPos = 0;
  this.awaitPos = 0;
  this.awaitIdentPos = 0;
  node.params = this.toAssignableList(params, true);
  this.parseFunctionBody(node, true, false, forInit);
  this.yieldPos = oldYieldPos;
  this.awaitPos = oldAwaitPos;
  this.awaitIdentPos = oldAwaitIdentPos;
  return this.finishNode(node, "ArrowFunctionExpression");
};
pp$5.parseFunctionBody = function(node, isArrowFunction, isMethod, forInit) {
  var isExpression = isArrowFunction && this.type !== types$1.braceL;
  var oldStrict = this.strict, useStrict = false;
  if (isExpression) {
    node.body = this.parseMaybeAssign(forInit);
    node.expression = true;
    this.checkParams(node, false);
  } else {
    var nonSimple = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(node.params);
    if (!oldStrict || nonSimple) {
      useStrict = this.strictDirective(this.end);
      if (useStrict && nonSimple) {
        this.raiseRecoverable(node.start, "Illegal 'use strict' directive in function with non-simple parameter list");
      }
    }
    var oldLabels = this.labels;
    this.labels = [];
    if (useStrict) {
      this.strict = true;
    }
    this.checkParams(node, !oldStrict && !useStrict && !isArrowFunction && !isMethod && this.isSimpleParamList(node.params));
    if (this.strict && node.id) {
      this.checkLValSimple(node.id, BIND_OUTSIDE);
    }
    node.body = this.parseBlock(false, void 0, useStrict && !oldStrict);
    node.expression = false;
    this.adaptDirectivePrologue(node.body.body);
    this.labels = oldLabels;
  }
  this.exitScope();
};
pp$5.isSimpleParamList = function(params) {
  for (var i2 = 0, list2 = params; i2 < list2.length; i2 += 1) {
    var param = list2[i2];
    if (param.type !== "Identifier") {
      return false;
    }
  }
  return true;
};
pp$5.checkParams = function(node, allowDuplicates) {
  var nameHash = /* @__PURE__ */ Object.create(null);
  for (var i2 = 0, list2 = node.params; i2 < list2.length; i2 += 1) {
    var param = list2[i2];
    this.checkLValInnerPattern(param, BIND_VAR, allowDuplicates ? null : nameHash);
  }
};
pp$5.parseExprList = function(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
  var elts = [], first = true;
  while (!this.eat(close)) {
    if (!first) {
      this.expect(types$1.comma);
      if (allowTrailingComma && this.afterTrailingComma(close)) {
        break;
      }
    } else {
      first = false;
    }
    var elt = void 0;
    if (allowEmpty && this.type === types$1.comma) {
      elt = null;
    } else if (this.type === types$1.ellipsis) {
      elt = this.parseSpread(refDestructuringErrors);
      if (refDestructuringErrors && this.type === types$1.comma && refDestructuringErrors.trailingComma < 0) {
        refDestructuringErrors.trailingComma = this.start;
      }
    } else {
      elt = this.parseMaybeAssign(false, refDestructuringErrors);
    }
    elts.push(elt);
  }
  return elts;
};
pp$5.checkUnreserved = function(ref2) {
  var start = ref2.start;
  var end = ref2.end;
  var name = ref2.name;
  if (this.inGenerator && name === "yield") {
    this.raiseRecoverable(start, "Cannot use 'yield' as identifier inside a generator");
  }
  if (this.inAsync && name === "await") {
    this.raiseRecoverable(start, "Cannot use 'await' as identifier inside an async function");
  }
  var isArgumentsID = name === "arguments" && !(start === this.statementStart && this.type === types$1.colon);
  if (!(this.currentThisScope().flags & SCOPE_VAR) && isArgumentsID) {
    this.raiseRecoverable(start, "Cannot use 'arguments' in class field initializer");
  }
  if (this.inClassStaticBlock && (isArgumentsID || name === "await")) {
    this.raise(start, "Cannot use " + name + " in class static initialization block");
  }
  if (this.keywords.test(name)) {
    this.raise(start, "Unexpected keyword '" + name + "'");
  }
  if (this.options.ecmaVersion < 6 && this.input.slice(start, end).indexOf("\\") !== -1) {
    return;
  }
  var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
  if (re.test(name)) {
    if (!this.inAsync && name === "await") {
      this.raiseRecoverable(start, "Cannot use keyword 'await' outside an async function");
    }
    this.raiseRecoverable(start, "The keyword '" + name + "' is reserved");
  }
};
pp$5.parseIdent = function(liberal) {
  var node = this.parseIdentNode();
  this.next(!!liberal);
  this.finishNode(node, "Identifier");
  if (!liberal) {
    this.checkUnreserved(node);
    if (node.name === "await" && !this.awaitIdentPos) {
      this.awaitIdentPos = node.start;
    }
  }
  return node;
};
pp$5.parseIdentNode = function() {
  var node = this.startNode();
  if (this.type === types$1.name) {
    node.name = this.value;
  } else if (this.type.keyword) {
    node.name = this.type.keyword;
    if ((node.name === "class" || node.name === "function") && !(this.lastTokEnd === this.lastTokStart + 1 && this.input.charCodeAt(this.lastTokStart) === 46 || this.lastTokEnd === this.lastTokStart + 2 && this.input.slice(this.lastTokStart, this.lastTokEnd) === "?.")) {
      this.context.pop();
    }
    this.type = types$1.name;
  } else {
    this.unexpected();
  }
  return node;
};
pp$5.parsePrivateIdent = function() {
  var node = this.startNode();
  if (this.type === types$1.privateId) {
    node.name = this.value;
  } else {
    this.unexpected();
  }
  this.next();
  this.finishNode(node, "PrivateIdentifier");
  if (this.options.checkPrivateFields) {
    if (this.privateNameStack.length === 0) {
      this.raise(node.start, "Private field '#" + node.name + "' must be declared in an enclosing class");
    } else {
      this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
    }
  }
  return node;
};
pp$5.parseYield = function(forInit) {
  if (!this.yieldPos) {
    this.yieldPos = this.start;
  }
  var node = this.startNode();
  this.next();
  if (this.type === types$1.semi || this.canInsertSemicolon() || this.type !== types$1.star && !this.type.startsExpr) {
    node.delegate = false;
    node.argument = null;
  } else {
    node.delegate = this.eat(types$1.star);
    node.argument = this.parseMaybeAssign(forInit);
  }
  return this.finishNode(node, "YieldExpression");
};
pp$5.parseAwait = function(forInit) {
  if (!this.awaitPos) {
    this.awaitPos = this.start;
  }
  var node = this.startNode();
  this.next();
  node.argument = this.parseMaybeUnary(null, true, false, forInit);
  return this.finishNode(node, "AwaitExpression");
};
var pp$4 = Parser.prototype;
pp$4.raise = function(pos, message) {
  var loc = getLineInfo(this.input, pos);
  message += " (" + loc.line + ":" + loc.column + ")";
  if (this.sourceFile) {
    message += " in " + this.sourceFile;
  }
  var err = new SyntaxError(message);
  err.pos = pos;
  err.loc = loc;
  err.raisedAt = this.pos;
  throw err;
};
pp$4.raiseRecoverable = pp$4.raise;
pp$4.curPosition = function() {
  if (this.options.locations) {
    return new Position(this.curLine, this.pos - this.lineStart);
  }
};
var pp$3 = Parser.prototype;
var Scope = function Scope2(flags) {
  this.flags = flags;
  this.var = [];
  this.lexical = [];
  this.functions = [];
};
pp$3.enterScope = function(flags) {
  this.scopeStack.push(new Scope(flags));
};
pp$3.exitScope = function() {
  this.scopeStack.pop();
};
pp$3.treatFunctionsAsVarInScope = function(scope) {
  return scope.flags & SCOPE_FUNCTION || !this.inModule && scope.flags & SCOPE_TOP;
};
pp$3.declareName = function(name, bindingType, pos) {
  var redeclared = false;
  if (bindingType === BIND_LEXICAL) {
    var scope = this.currentScope();
    redeclared = scope.lexical.indexOf(name) > -1 || scope.functions.indexOf(name) > -1 || scope.var.indexOf(name) > -1;
    scope.lexical.push(name);
    if (this.inModule && scope.flags & SCOPE_TOP) {
      delete this.undefinedExports[name];
    }
  } else if (bindingType === BIND_SIMPLE_CATCH) {
    var scope$1 = this.currentScope();
    scope$1.lexical.push(name);
  } else if (bindingType === BIND_FUNCTION) {
    var scope$2 = this.currentScope();
    if (this.treatFunctionsAsVar) {
      redeclared = scope$2.lexical.indexOf(name) > -1;
    } else {
      redeclared = scope$2.lexical.indexOf(name) > -1 || scope$2.var.indexOf(name) > -1;
    }
    scope$2.functions.push(name);
  } else {
    for (var i2 = this.scopeStack.length - 1; i2 >= 0; --i2) {
      var scope$3 = this.scopeStack[i2];
      if (scope$3.lexical.indexOf(name) > -1 && !(scope$3.flags & SCOPE_SIMPLE_CATCH && scope$3.lexical[0] === name) || !this.treatFunctionsAsVarInScope(scope$3) && scope$3.functions.indexOf(name) > -1) {
        redeclared = true;
        break;
      }
      scope$3.var.push(name);
      if (this.inModule && scope$3.flags & SCOPE_TOP) {
        delete this.undefinedExports[name];
      }
      if (scope$3.flags & SCOPE_VAR) {
        break;
      }
    }
  }
  if (redeclared) {
    this.raiseRecoverable(pos, "Identifier '" + name + "' has already been declared");
  }
};
pp$3.checkLocalExport = function(id2) {
  if (this.scopeStack[0].lexical.indexOf(id2.name) === -1 && this.scopeStack[0].var.indexOf(id2.name) === -1) {
    this.undefinedExports[id2.name] = id2;
  }
};
pp$3.currentScope = function() {
  return this.scopeStack[this.scopeStack.length - 1];
};
pp$3.currentVarScope = function() {
  for (var i2 = this.scopeStack.length - 1; ; i2--) {
    var scope = this.scopeStack[i2];
    if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)) {
      return scope;
    }
  }
};
pp$3.currentThisScope = function() {
  for (var i2 = this.scopeStack.length - 1; ; i2--) {
    var scope = this.scopeStack[i2];
    if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) && !(scope.flags & SCOPE_ARROW)) {
      return scope;
    }
  }
};
var Node = function Node2(parser, pos, loc) {
  this.type = "";
  this.start = pos;
  this.end = 0;
  if (parser.options.locations) {
    this.loc = new SourceLocation(parser, loc);
  }
  if (parser.options.directSourceFile) {
    this.sourceFile = parser.options.directSourceFile;
  }
  if (parser.options.ranges) {
    this.range = [pos, 0];
  }
};
var pp$2 = Parser.prototype;
pp$2.startNode = function() {
  return new Node(this, this.start, this.startLoc);
};
pp$2.startNodeAt = function(pos, loc) {
  return new Node(this, pos, loc);
};
function finishNodeAt(node, type, pos, loc) {
  node.type = type;
  node.end = pos;
  if (this.options.locations) {
    node.loc.end = loc;
  }
  if (this.options.ranges) {
    node.range[1] = pos;
  }
  return node;
}
pp$2.finishNode = function(node, type) {
  return finishNodeAt.call(this, node, type, this.lastTokEnd, this.lastTokEndLoc);
};
pp$2.finishNodeAt = function(node, type, pos, loc) {
  return finishNodeAt.call(this, node, type, pos, loc);
};
pp$2.copyNode = function(node) {
  var newNode = new Node(this, node.start, this.startLoc);
  for (var prop in node) {
    newNode[prop] = node[prop];
  }
  return newNode;
};
var scriptValuesAddedInUnicode = "Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz";
var ecma9BinaryProperties = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS";
var ecma10BinaryProperties = ecma9BinaryProperties + " Extended_Pictographic";
var ecma11BinaryProperties = ecma10BinaryProperties;
var ecma12BinaryProperties = ecma11BinaryProperties + " EBase EComp EMod EPres ExtPict";
var ecma13BinaryProperties = ecma12BinaryProperties;
var ecma14BinaryProperties = ecma13BinaryProperties;
var unicodeBinaryProperties = {
  9: ecma9BinaryProperties,
  10: ecma10BinaryProperties,
  11: ecma11BinaryProperties,
  12: ecma12BinaryProperties,
  13: ecma13BinaryProperties,
  14: ecma14BinaryProperties
};
var ecma14BinaryPropertiesOfStrings = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji";
var unicodeBinaryPropertiesOfStrings = {
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: ecma14BinaryPropertiesOfStrings
};
var unicodeGeneralCategoryValues = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu";
var ecma9ScriptValues = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb";
var ecma10ScriptValues = ecma9ScriptValues + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd";
var ecma11ScriptValues = ecma10ScriptValues + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho";
var ecma12ScriptValues = ecma11ScriptValues + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi";
var ecma13ScriptValues = ecma12ScriptValues + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith";
var ecma14ScriptValues = ecma13ScriptValues + " " + scriptValuesAddedInUnicode;
var unicodeScriptValues = {
  9: ecma9ScriptValues,
  10: ecma10ScriptValues,
  11: ecma11ScriptValues,
  12: ecma12ScriptValues,
  13: ecma13ScriptValues,
  14: ecma14ScriptValues
};
var data = {};
function buildUnicodeData(ecmaVersion2) {
  var d = data[ecmaVersion2] = {
    binary: wordsRegexp(unicodeBinaryProperties[ecmaVersion2] + " " + unicodeGeneralCategoryValues),
    binaryOfStrings: wordsRegexp(unicodeBinaryPropertiesOfStrings[ecmaVersion2]),
    nonBinary: {
      General_Category: wordsRegexp(unicodeGeneralCategoryValues),
      Script: wordsRegexp(unicodeScriptValues[ecmaVersion2])
    }
  };
  d.nonBinary.Script_Extensions = d.nonBinary.Script;
  d.nonBinary.gc = d.nonBinary.General_Category;
  d.nonBinary.sc = d.nonBinary.Script;
  d.nonBinary.scx = d.nonBinary.Script_Extensions;
}
for (i = 0, list = [9, 10, 11, 12, 13, 14]; i < list.length; i += 1) {
  ecmaVersion = list[i];
  buildUnicodeData(ecmaVersion);
}
var ecmaVersion;
var i;
var list;
var pp$1 = Parser.prototype;
var BranchID = function BranchID2(parent, base) {
  this.parent = parent;
  this.mark = null;
};
BranchID.prototype.separatedFrom = function separatedFrom(alt) {
  for (var mark2 = this; mark2; mark2 = mark2.parent) {
    mark2.mark = this;
  }
  for (var scan = alt; scan; scan = scan.parent) {
    if (scan.mark === this) {
      return scan !== alt && scan !== this;
    }
  }
  return alt !== this;
};
var RegExpValidationState = function RegExpValidationState2(parser) {
  this.parser = parser;
  this.validFlags = "gim" + (parser.options.ecmaVersion >= 6 ? "uy" : "") + (parser.options.ecmaVersion >= 9 ? "s" : "") + (parser.options.ecmaVersion >= 13 ? "d" : "") + (parser.options.ecmaVersion >= 15 ? "v" : "");
  this.unicodeProperties = data[parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion];
  this.source = "";
  this.flags = "";
  this.start = 0;
  this.switchU = false;
  this.switchV = false;
  this.switchN = false;
  this.pos = 0;
  this.lastIntValue = 0;
  this.lastStringValue = "";
  this.lastAssertionIsQuantifiable = false;
  this.numCapturingParens = 0;
  this.maxBackReference = 0;
  this.groupNames = /* @__PURE__ */ Object.create(null);
  this.backReferenceNames = [];
  this.branchID = null;
};
RegExpValidationState.prototype.reset = function reset(start, pattern, flags) {
  var unicodeSets = flags.indexOf("v") !== -1;
  var unicode = flags.indexOf("u") !== -1;
  this.start = start | 0;
  this.source = pattern + "";
  this.flags = flags;
  if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
    this.switchU = true;
    this.switchV = true;
    this.switchN = true;
  } else {
    this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
    this.switchV = false;
    this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
  }
};
RegExpValidationState.prototype.raise = function raise(message) {
  this.parser.raiseRecoverable(this.start, "Invalid regular expression: /" + this.source + "/: " + message);
};
RegExpValidationState.prototype.at = function at(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return -1;
  }
  var c = s.charCodeAt(i2);
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l) {
    return c;
  }
  var next2 = s.charCodeAt(i2 + 1);
  return next2 >= 56320 && next2 <= 57343 ? (c << 10) + next2 - 56613888 : c;
};
RegExpValidationState.prototype.nextIndex = function nextIndex(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return l;
  }
  var c = s.charCodeAt(i2), next2;
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l || (next2 = s.charCodeAt(i2 + 1)) < 56320 || next2 > 57343) {
    return i2 + 1;
  }
  return i2 + 2;
};
RegExpValidationState.prototype.current = function current(forceU) {
  if (forceU === void 0) forceU = false;
  return this.at(this.pos, forceU);
};
RegExpValidationState.prototype.lookahead = function lookahead(forceU) {
  if (forceU === void 0) forceU = false;
  return this.at(this.nextIndex(this.pos, forceU), forceU);
};
RegExpValidationState.prototype.advance = function advance(forceU) {
  if (forceU === void 0) forceU = false;
  this.pos = this.nextIndex(this.pos, forceU);
};
RegExpValidationState.prototype.eat = function eat(ch, forceU) {
  if (forceU === void 0) forceU = false;
  if (this.current(forceU) === ch) {
    this.advance(forceU);
    return true;
  }
  return false;
};
RegExpValidationState.prototype.eatChars = function eatChars(chs, forceU) {
  if (forceU === void 0) forceU = false;
  var pos = this.pos;
  for (var i2 = 0, list2 = chs; i2 < list2.length; i2 += 1) {
    var ch = list2[i2];
    var current2 = this.at(pos, forceU);
    if (current2 === -1 || current2 !== ch) {
      return false;
    }
    pos = this.nextIndex(pos, forceU);
  }
  this.pos = pos;
  return true;
};
pp$1.validateRegExpFlags = function(state) {
  var validFlags = state.validFlags;
  var flags = state.flags;
  var u2 = false;
  var v = false;
  for (var i2 = 0; i2 < flags.length; i2++) {
    var flag = flags.charAt(i2);
    if (validFlags.indexOf(flag) === -1) {
      this.raise(state.start, "Invalid regular expression flag");
    }
    if (flags.indexOf(flag, i2 + 1) > -1) {
      this.raise(state.start, "Duplicate regular expression flag");
    }
    if (flag === "u") {
      u2 = true;
    }
    if (flag === "v") {
      v = true;
    }
  }
  if (this.options.ecmaVersion >= 15 && u2 && v) {
    this.raise(state.start, "Invalid regular expression flag");
  }
};
function hasProp(obj) {
  for (var _ in obj) {
    return true;
  }
  return false;
}
pp$1.validateRegExpPattern = function(state) {
  this.regexp_pattern(state);
  if (!state.switchN && this.options.ecmaVersion >= 9 && hasProp(state.groupNames)) {
    state.switchN = true;
    this.regexp_pattern(state);
  }
};
pp$1.regexp_pattern = function(state) {
  state.pos = 0;
  state.lastIntValue = 0;
  state.lastStringValue = "";
  state.lastAssertionIsQuantifiable = false;
  state.numCapturingParens = 0;
  state.maxBackReference = 0;
  state.groupNames = /* @__PURE__ */ Object.create(null);
  state.backReferenceNames.length = 0;
  state.branchID = null;
  this.regexp_disjunction(state);
  if (state.pos !== state.source.length) {
    if (state.eat(
      41
      /* ) */
    )) {
      state.raise("Unmatched ')'");
    }
    if (state.eat(
      93
      /* ] */
    ) || state.eat(
      125
      /* } */
    )) {
      state.raise("Lone quantifier brackets");
    }
  }
  if (state.maxBackReference > state.numCapturingParens) {
    state.raise("Invalid escape");
  }
  for (var i2 = 0, list2 = state.backReferenceNames; i2 < list2.length; i2 += 1) {
    var name = list2[i2];
    if (!state.groupNames[name]) {
      state.raise("Invalid named capture referenced");
    }
  }
};
pp$1.regexp_disjunction = function(state) {
  var trackDisjunction = this.options.ecmaVersion >= 16;
  if (trackDisjunction) {
    state.branchID = new BranchID(state.branchID);
  }
  this.regexp_alternative(state);
  while (state.eat(
    124
    /* | */
  )) {
    if (trackDisjunction) {
      state.branchID = new BranchID(state.branchID.parent);
    }
    this.regexp_alternative(state);
  }
  if (trackDisjunction) {
    state.branchID = state.branchID.parent;
  }
  if (this.regexp_eatQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  if (state.eat(
    123
    /* { */
  )) {
    state.raise("Lone quantifier brackets");
  }
};
pp$1.regexp_alternative = function(state) {
  while (state.pos < state.source.length && this.regexp_eatTerm(state)) {
  }
};
pp$1.regexp_eatTerm = function(state) {
  if (this.regexp_eatAssertion(state)) {
    if (state.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(state)) {
      if (state.switchU) {
        state.raise("Invalid quantifier");
      }
    }
    return true;
  }
  if (state.switchU ? this.regexp_eatAtom(state) : this.regexp_eatExtendedAtom(state)) {
    this.regexp_eatQuantifier(state);
    return true;
  }
  return false;
};
pp$1.regexp_eatAssertion = function(state) {
  var start = state.pos;
  state.lastAssertionIsQuantifiable = false;
  if (state.eat(
    94
    /* ^ */
  ) || state.eat(
    36
    /* $ */
  )) {
    return true;
  }
  if (state.eat(
    92
    /* \ */
  )) {
    if (state.eat(
      66
      /* B */
    ) || state.eat(
      98
      /* b */
    )) {
      return true;
    }
    state.pos = start;
  }
  if (state.eat(
    40
    /* ( */
  ) && state.eat(
    63
    /* ? */
  )) {
    var lookbehind = false;
    if (this.options.ecmaVersion >= 9) {
      lookbehind = state.eat(
        60
        /* < */
      );
    }
    if (state.eat(
      61
      /* = */
    ) || state.eat(
      33
      /* ! */
    )) {
      this.regexp_disjunction(state);
      if (!state.eat(
        41
        /* ) */
      )) {
        state.raise("Unterminated group");
      }
      state.lastAssertionIsQuantifiable = !lookbehind;
      return true;
    }
  }
  state.pos = start;
  return false;
};
pp$1.regexp_eatQuantifier = function(state, noError) {
  if (noError === void 0) noError = false;
  if (this.regexp_eatQuantifierPrefix(state, noError)) {
    state.eat(
      63
      /* ? */
    );
    return true;
  }
  return false;
};
pp$1.regexp_eatQuantifierPrefix = function(state, noError) {
  return state.eat(
    42
    /* * */
  ) || state.eat(
    43
    /* + */
  ) || state.eat(
    63
    /* ? */
  ) || this.regexp_eatBracedQuantifier(state, noError);
};
pp$1.regexp_eatBracedQuantifier = function(state, noError) {
  var start = state.pos;
  if (state.eat(
    123
    /* { */
  )) {
    var min = 0, max = -1;
    if (this.regexp_eatDecimalDigits(state)) {
      min = state.lastIntValue;
      if (state.eat(
        44
        /* , */
      ) && this.regexp_eatDecimalDigits(state)) {
        max = state.lastIntValue;
      }
      if (state.eat(
        125
        /* } */
      )) {
        if (max !== -1 && max < min && !noError) {
          state.raise("numbers out of order in {} quantifier");
        }
        return true;
      }
    }
    if (state.switchU && !noError) {
      state.raise("Incomplete quantifier");
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatAtom = function(state) {
  return this.regexp_eatPatternCharacters(state) || state.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(state) || this.regexp_eatCharacterClass(state) || this.regexp_eatUncapturingGroup(state) || this.regexp_eatCapturingGroup(state);
};
pp$1.regexp_eatReverseSolidusAtomEscape = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatAtomEscape(state)) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatUncapturingGroup = function(state) {
  var start = state.pos;
  if (state.eat(
    40
    /* ( */
  )) {
    if (state.eat(
      63
      /* ? */
    )) {
      if (this.options.ecmaVersion >= 16) {
        var addModifiers = this.regexp_eatModifiers(state);
        var hasHyphen = state.eat(
          45
          /* - */
        );
        if (addModifiers || hasHyphen) {
          for (var i2 = 0; i2 < addModifiers.length; i2++) {
            var modifier = addModifiers.charAt(i2);
            if (addModifiers.indexOf(modifier, i2 + 1) > -1) {
              state.raise("Duplicate regular expression modifiers");
            }
          }
          if (hasHyphen) {
            var removeModifiers = this.regexp_eatModifiers(state);
            if (!addModifiers && !removeModifiers && state.current() === 58) {
              state.raise("Invalid regular expression modifiers");
            }
            for (var i$1 = 0; i$1 < removeModifiers.length; i$1++) {
              var modifier$1 = removeModifiers.charAt(i$1);
              if (removeModifiers.indexOf(modifier$1, i$1 + 1) > -1 || addModifiers.indexOf(modifier$1) > -1) {
                state.raise("Duplicate regular expression modifiers");
              }
            }
          }
        }
      }
      if (state.eat(
        58
        /* : */
      )) {
        this.regexp_disjunction(state);
        if (state.eat(
          41
          /* ) */
        )) {
          return true;
        }
        state.raise("Unterminated group");
      }
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatCapturingGroup = function(state) {
  if (state.eat(
    40
    /* ( */
  )) {
    if (this.options.ecmaVersion >= 9) {
      this.regexp_groupSpecifier(state);
    } else if (state.current() === 63) {
      state.raise("Invalid group");
    }
    this.regexp_disjunction(state);
    if (state.eat(
      41
      /* ) */
    )) {
      state.numCapturingParens += 1;
      return true;
    }
    state.raise("Unterminated group");
  }
  return false;
};
pp$1.regexp_eatModifiers = function(state) {
  var modifiers = "";
  var ch = 0;
  while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
    modifiers += codePointToString(ch);
    state.advance();
  }
  return modifiers;
};
function isRegularExpressionModifier(ch) {
  return ch === 105 || ch === 109 || ch === 115;
}
pp$1.regexp_eatExtendedAtom = function(state) {
  return state.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(state) || this.regexp_eatCharacterClass(state) || this.regexp_eatUncapturingGroup(state) || this.regexp_eatCapturingGroup(state) || this.regexp_eatInvalidBracedQuantifier(state) || this.regexp_eatExtendedPatternCharacter(state);
};
pp$1.regexp_eatInvalidBracedQuantifier = function(state) {
  if (this.regexp_eatBracedQuantifier(state, true)) {
    state.raise("Nothing to repeat");
  }
  return false;
};
pp$1.regexp_eatSyntaxCharacter = function(state) {
  var ch = state.current();
  if (isSyntaxCharacter(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
function isSyntaxCharacter(ch) {
  return ch === 36 || ch >= 40 && ch <= 43 || ch === 46 || ch === 63 || ch >= 91 && ch <= 94 || ch >= 123 && ch <= 125;
}
pp$1.regexp_eatPatternCharacters = function(state) {
  var start = state.pos;
  var ch = 0;
  while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
    state.advance();
  }
  return state.pos !== start;
};
pp$1.regexp_eatExtendedPatternCharacter = function(state) {
  var ch = state.current();
  if (ch !== -1 && ch !== 36 && !(ch >= 40 && ch <= 43) && ch !== 46 && ch !== 63 && ch !== 91 && ch !== 94 && ch !== 124) {
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_groupSpecifier = function(state) {
  if (state.eat(
    63
    /* ? */
  )) {
    if (!this.regexp_eatGroupName(state)) {
      state.raise("Invalid group");
    }
    var trackDisjunction = this.options.ecmaVersion >= 16;
    var known3 = state.groupNames[state.lastStringValue];
    if (known3) {
      if (trackDisjunction) {
        for (var i2 = 0, list2 = known3; i2 < list2.length; i2 += 1) {
          var altID = list2[i2];
          if (!altID.separatedFrom(state.branchID)) {
            state.raise("Duplicate capture group name");
          }
        }
      } else {
        state.raise("Duplicate capture group name");
      }
    }
    if (trackDisjunction) {
      (known3 || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
    } else {
      state.groupNames[state.lastStringValue] = true;
    }
  }
};
pp$1.regexp_eatGroupName = function(state) {
  state.lastStringValue = "";
  if (state.eat(
    60
    /* < */
  )) {
    if (this.regexp_eatRegExpIdentifierName(state) && state.eat(
      62
      /* > */
    )) {
      return true;
    }
    state.raise("Invalid capture group name");
  }
  return false;
};
pp$1.regexp_eatRegExpIdentifierName = function(state) {
  state.lastStringValue = "";
  if (this.regexp_eatRegExpIdentifierStart(state)) {
    state.lastStringValue += codePointToString(state.lastIntValue);
    while (this.regexp_eatRegExpIdentifierPart(state)) {
      state.lastStringValue += codePointToString(state.lastIntValue);
    }
    return true;
  }
  return false;
};
pp$1.regexp_eatRegExpIdentifierStart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);
  if (ch === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierStart(ch)) {
    state.lastIntValue = ch;
    return true;
  }
  state.pos = start;
  return false;
};
function isRegExpIdentifierStart(ch) {
  return isIdentifierStart(ch, true) || ch === 36 || ch === 95;
}
pp$1.regexp_eatRegExpIdentifierPart = function(state) {
  var start = state.pos;
  var forceU = this.options.ecmaVersion >= 11;
  var ch = state.current(forceU);
  state.advance(forceU);
  if (ch === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
    ch = state.lastIntValue;
  }
  if (isRegExpIdentifierPart(ch)) {
    state.lastIntValue = ch;
    return true;
  }
  state.pos = start;
  return false;
};
function isRegExpIdentifierPart(ch) {
  return isIdentifierChar(ch, true) || ch === 36 || ch === 95 || ch === 8204 || ch === 8205;
}
pp$1.regexp_eatAtomEscape = function(state) {
  if (this.regexp_eatBackReference(state) || this.regexp_eatCharacterClassEscape(state) || this.regexp_eatCharacterEscape(state) || state.switchN && this.regexp_eatKGroupName(state)) {
    return true;
  }
  if (state.switchU) {
    if (state.current() === 99) {
      state.raise("Invalid unicode escape");
    }
    state.raise("Invalid escape");
  }
  return false;
};
pp$1.regexp_eatBackReference = function(state) {
  var start = state.pos;
  if (this.regexp_eatDecimalEscape(state)) {
    var n = state.lastIntValue;
    if (state.switchU) {
      if (n > state.maxBackReference) {
        state.maxBackReference = n;
      }
      return true;
    }
    if (n <= state.numCapturingParens) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatKGroupName = function(state) {
  if (state.eat(
    107
    /* k */
  )) {
    if (this.regexp_eatGroupName(state)) {
      state.backReferenceNames.push(state.lastStringValue);
      return true;
    }
    state.raise("Invalid named reference");
  }
  return false;
};
pp$1.regexp_eatCharacterEscape = function(state) {
  return this.regexp_eatControlEscape(state) || this.regexp_eatCControlLetter(state) || this.regexp_eatZero(state) || this.regexp_eatHexEscapeSequence(state) || this.regexp_eatRegExpUnicodeEscapeSequence(state, false) || !state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state) || this.regexp_eatIdentityEscape(state);
};
pp$1.regexp_eatCControlLetter = function(state) {
  var start = state.pos;
  if (state.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatControlLetter(state)) {
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatZero = function(state) {
  if (state.current() === 48 && !isDecimalDigit(state.lookahead())) {
    state.lastIntValue = 0;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatControlEscape = function(state) {
  var ch = state.current();
  if (ch === 116) {
    state.lastIntValue = 9;
    state.advance();
    return true;
  }
  if (ch === 110) {
    state.lastIntValue = 10;
    state.advance();
    return true;
  }
  if (ch === 118) {
    state.lastIntValue = 11;
    state.advance();
    return true;
  }
  if (ch === 102) {
    state.lastIntValue = 12;
    state.advance();
    return true;
  }
  if (ch === 114) {
    state.lastIntValue = 13;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatControlLetter = function(state) {
  var ch = state.current();
  if (isControlLetter(ch)) {
    state.lastIntValue = ch % 32;
    state.advance();
    return true;
  }
  return false;
};
function isControlLetter(ch) {
  return ch >= 65 && ch <= 90 || ch >= 97 && ch <= 122;
}
pp$1.regexp_eatRegExpUnicodeEscapeSequence = function(state, forceU) {
  if (forceU === void 0) forceU = false;
  var start = state.pos;
  var switchU = forceU || state.switchU;
  if (state.eat(
    117
    /* u */
  )) {
    if (this.regexp_eatFixedHexDigits(state, 4)) {
      var lead = state.lastIntValue;
      if (switchU && lead >= 55296 && lead <= 56319) {
        var leadSurrogateEnd = state.pos;
        if (state.eat(
          92
          /* \ */
        ) && state.eat(
          117
          /* u */
        ) && this.regexp_eatFixedHexDigits(state, 4)) {
          var trail3 = state.lastIntValue;
          if (trail3 >= 56320 && trail3 <= 57343) {
            state.lastIntValue = (lead - 55296) * 1024 + (trail3 - 56320) + 65536;
            return true;
          }
        }
        state.pos = leadSurrogateEnd;
        state.lastIntValue = lead;
      }
      return true;
    }
    if (switchU && state.eat(
      123
      /* { */
    ) && this.regexp_eatHexDigits(state) && state.eat(
      125
      /* } */
    ) && isValidUnicode(state.lastIntValue)) {
      return true;
    }
    if (switchU) {
      state.raise("Invalid unicode escape");
    }
    state.pos = start;
  }
  return false;
};
function isValidUnicode(ch) {
  return ch >= 0 && ch <= 1114111;
}
pp$1.regexp_eatIdentityEscape = function(state) {
  if (state.switchU) {
    if (this.regexp_eatSyntaxCharacter(state)) {
      return true;
    }
    if (state.eat(
      47
      /* / */
    )) {
      state.lastIntValue = 47;
      return true;
    }
    return false;
  }
  var ch = state.current();
  if (ch !== 99 && (!state.switchN || ch !== 107)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatDecimalEscape = function(state) {
  state.lastIntValue = 0;
  var ch = state.current();
  if (ch >= 49 && ch <= 57) {
    do {
      state.lastIntValue = 10 * state.lastIntValue + (ch - 48);
      state.advance();
    } while ((ch = state.current()) >= 48 && ch <= 57);
    return true;
  }
  return false;
};
var CharSetNone = 0;
var CharSetOk = 1;
var CharSetString = 2;
pp$1.regexp_eatCharacterClassEscape = function(state) {
  var ch = state.current();
  if (isCharacterClassEscape(ch)) {
    state.lastIntValue = -1;
    state.advance();
    return CharSetOk;
  }
  var negate = false;
  if (state.switchU && this.options.ecmaVersion >= 9 && ((negate = ch === 80) || ch === 112)) {
    state.lastIntValue = -1;
    state.advance();
    var result;
    if (state.eat(
      123
      /* { */
    ) && (result = this.regexp_eatUnicodePropertyValueExpression(state)) && state.eat(
      125
      /* } */
    )) {
      if (negate && result === CharSetString) {
        state.raise("Invalid property name");
      }
      return result;
    }
    state.raise("Invalid property name");
  }
  return CharSetNone;
};
function isCharacterClassEscape(ch) {
  return ch === 100 || ch === 68 || ch === 115 || ch === 83 || ch === 119 || ch === 87;
}
pp$1.regexp_eatUnicodePropertyValueExpression = function(state) {
  var start = state.pos;
  if (this.regexp_eatUnicodePropertyName(state) && state.eat(
    61
    /* = */
  )) {
    var name = state.lastStringValue;
    if (this.regexp_eatUnicodePropertyValue(state)) {
      var value = state.lastStringValue;
      this.regexp_validateUnicodePropertyNameAndValue(state, name, value);
      return CharSetOk;
    }
  }
  state.pos = start;
  if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
    var nameOrValue = state.lastStringValue;
    return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue);
  }
  return CharSetNone;
};
pp$1.regexp_validateUnicodePropertyNameAndValue = function(state, name, value) {
  if (!hasOwn(state.unicodeProperties.nonBinary, name)) {
    state.raise("Invalid property name");
  }
  if (!state.unicodeProperties.nonBinary[name].test(value)) {
    state.raise("Invalid property value");
  }
};
pp$1.regexp_validateUnicodePropertyNameOrValue = function(state, nameOrValue) {
  if (state.unicodeProperties.binary.test(nameOrValue)) {
    return CharSetOk;
  }
  if (state.switchV && state.unicodeProperties.binaryOfStrings.test(nameOrValue)) {
    return CharSetString;
  }
  state.raise("Invalid property name");
};
pp$1.regexp_eatUnicodePropertyName = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyNameCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== "";
};
function isUnicodePropertyNameCharacter(ch) {
  return isControlLetter(ch) || ch === 95;
}
pp$1.regexp_eatUnicodePropertyValue = function(state) {
  var ch = 0;
  state.lastStringValue = "";
  while (isUnicodePropertyValueCharacter(ch = state.current())) {
    state.lastStringValue += codePointToString(ch);
    state.advance();
  }
  return state.lastStringValue !== "";
};
function isUnicodePropertyValueCharacter(ch) {
  return isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch);
}
pp$1.regexp_eatLoneUnicodePropertyNameOrValue = function(state) {
  return this.regexp_eatUnicodePropertyValue(state);
};
pp$1.regexp_eatCharacterClass = function(state) {
  if (state.eat(
    91
    /* [ */
  )) {
    var negate = state.eat(
      94
      /* ^ */
    );
    var result = this.regexp_classContents(state);
    if (!state.eat(
      93
      /* ] */
    )) {
      state.raise("Unterminated character class");
    }
    if (negate && result === CharSetString) {
      state.raise("Negated character class may contain strings");
    }
    return true;
  }
  return false;
};
pp$1.regexp_classContents = function(state) {
  if (state.current() === 93) {
    return CharSetOk;
  }
  if (state.switchV) {
    return this.regexp_classSetExpression(state);
  }
  this.regexp_nonEmptyClassRanges(state);
  return CharSetOk;
};
pp$1.regexp_nonEmptyClassRanges = function(state) {
  while (this.regexp_eatClassAtom(state)) {
    var left2 = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassAtom(state)) {
      var right = state.lastIntValue;
      if (state.switchU && (left2 === -1 || right === -1)) {
        state.raise("Invalid character class");
      }
      if (left2 !== -1 && right !== -1 && left2 > right) {
        state.raise("Range out of order in character class");
      }
    }
  }
};
pp$1.regexp_eatClassAtom = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatClassEscape(state)) {
      return true;
    }
    if (state.switchU) {
      var ch$1 = state.current();
      if (ch$1 === 99 || isOctalDigit(ch$1)) {
        state.raise("Invalid class escape");
      }
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  var ch = state.current();
  if (ch !== 93) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatClassEscape = function(state) {
  var start = state.pos;
  if (state.eat(
    98
    /* b */
  )) {
    state.lastIntValue = 8;
    return true;
  }
  if (state.switchU && state.eat(
    45
    /* - */
  )) {
    state.lastIntValue = 45;
    return true;
  }
  if (!state.switchU && state.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatClassControlLetter(state)) {
      return true;
    }
    state.pos = start;
  }
  return this.regexp_eatCharacterClassEscape(state) || this.regexp_eatCharacterEscape(state);
};
pp$1.regexp_classSetExpression = function(state) {
  var result = CharSetOk, subResult;
  if (this.regexp_eatClassSetRange(state)) ;
  else if (subResult = this.regexp_eatClassSetOperand(state)) {
    if (subResult === CharSetString) {
      result = CharSetString;
    }
    var start = state.pos;
    while (state.eatChars(
      [38, 38]
      /* && */
    )) {
      if (state.current() !== 38 && (subResult = this.regexp_eatClassSetOperand(state))) {
        if (subResult !== CharSetString) {
          result = CharSetOk;
        }
        continue;
      }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) {
      return result;
    }
    while (state.eatChars(
      [45, 45]
      /* -- */
    )) {
      if (this.regexp_eatClassSetOperand(state)) {
        continue;
      }
      state.raise("Invalid character in character class");
    }
    if (start !== state.pos) {
      return result;
    }
  } else {
    state.raise("Invalid character in character class");
  }
  for (; ; ) {
    if (this.regexp_eatClassSetRange(state)) {
      continue;
    }
    subResult = this.regexp_eatClassSetOperand(state);
    if (!subResult) {
      return result;
    }
    if (subResult === CharSetString) {
      result = CharSetString;
    }
  }
};
pp$1.regexp_eatClassSetRange = function(state) {
  var start = state.pos;
  if (this.regexp_eatClassSetCharacter(state)) {
    var left2 = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassSetCharacter(state)) {
      var right = state.lastIntValue;
      if (left2 !== -1 && right !== -1 && left2 > right) {
        state.raise("Range out of order in character class");
      }
      return true;
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatClassSetOperand = function(state) {
  if (this.regexp_eatClassSetCharacter(state)) {
    return CharSetOk;
  }
  return this.regexp_eatClassStringDisjunction(state) || this.regexp_eatNestedClass(state);
};
pp$1.regexp_eatNestedClass = function(state) {
  var start = state.pos;
  if (state.eat(
    91
    /* [ */
  )) {
    var negate = state.eat(
      94
      /* ^ */
    );
    var result = this.regexp_classContents(state);
    if (state.eat(
      93
      /* ] */
    )) {
      if (negate && result === CharSetString) {
        state.raise("Negated character class may contain strings");
      }
      return result;
    }
    state.pos = start;
  }
  if (state.eat(
    92
    /* \ */
  )) {
    var result$1 = this.regexp_eatCharacterClassEscape(state);
    if (result$1) {
      return result$1;
    }
    state.pos = start;
  }
  return null;
};
pp$1.regexp_eatClassStringDisjunction = function(state) {
  var start = state.pos;
  if (state.eatChars(
    [92, 113]
    /* \q */
  )) {
    if (state.eat(
      123
      /* { */
    )) {
      var result = this.regexp_classStringDisjunctionContents(state);
      if (state.eat(
        125
        /* } */
      )) {
        return result;
      }
    } else {
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return null;
};
pp$1.regexp_classStringDisjunctionContents = function(state) {
  var result = this.regexp_classString(state);
  while (state.eat(
    124
    /* | */
  )) {
    if (this.regexp_classString(state) === CharSetString) {
      result = CharSetString;
    }
  }
  return result;
};
pp$1.regexp_classString = function(state) {
  var count2 = 0;
  while (this.regexp_eatClassSetCharacter(state)) {
    count2++;
  }
  return count2 === 1 ? CharSetOk : CharSetString;
};
pp$1.regexp_eatClassSetCharacter = function(state) {
  var start = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatCharacterEscape(state) || this.regexp_eatClassSetReservedPunctuator(state)) {
      return true;
    }
    if (state.eat(
      98
      /* b */
    )) {
      state.lastIntValue = 8;
      return true;
    }
    state.pos = start;
    return false;
  }
  var ch = state.current();
  if (ch < 0 || ch === state.lookahead() && isClassSetReservedDoublePunctuatorCharacter(ch)) {
    return false;
  }
  if (isClassSetSyntaxCharacter(ch)) {
    return false;
  }
  state.advance();
  state.lastIntValue = ch;
  return true;
};
function isClassSetReservedDoublePunctuatorCharacter(ch) {
  return ch === 33 || ch >= 35 && ch <= 38 || ch >= 42 && ch <= 44 || ch === 46 || ch >= 58 && ch <= 64 || ch === 94 || ch === 96 || ch === 126;
}
function isClassSetSyntaxCharacter(ch) {
  return ch === 40 || ch === 41 || ch === 45 || ch === 47 || ch >= 91 && ch <= 93 || ch >= 123 && ch <= 125;
}
pp$1.regexp_eatClassSetReservedPunctuator = function(state) {
  var ch = state.current();
  if (isClassSetReservedPunctuator(ch)) {
    state.lastIntValue = ch;
    state.advance();
    return true;
  }
  return false;
};
function isClassSetReservedPunctuator(ch) {
  return ch === 33 || ch === 35 || ch === 37 || ch === 38 || ch === 44 || ch === 45 || ch >= 58 && ch <= 62 || ch === 64 || ch === 96 || ch === 126;
}
pp$1.regexp_eatClassControlLetter = function(state) {
  var ch = state.current();
  if (isDecimalDigit(ch) || ch === 95) {
    state.lastIntValue = ch % 32;
    state.advance();
    return true;
  }
  return false;
};
pp$1.regexp_eatHexEscapeSequence = function(state) {
  var start = state.pos;
  if (state.eat(
    120
    /* x */
  )) {
    if (this.regexp_eatFixedHexDigits(state, 2)) {
      return true;
    }
    if (state.switchU) {
      state.raise("Invalid escape");
    }
    state.pos = start;
  }
  return false;
};
pp$1.regexp_eatDecimalDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isDecimalDigit(ch = state.current())) {
    state.lastIntValue = 10 * state.lastIntValue + (ch - 48);
    state.advance();
  }
  return state.pos !== start;
};
function isDecimalDigit(ch) {
  return ch >= 48 && ch <= 57;
}
pp$1.regexp_eatHexDigits = function(state) {
  var start = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isHexDigit(ch = state.current())) {
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return state.pos !== start;
};
function isHexDigit(ch) {
  return ch >= 48 && ch <= 57 || ch >= 65 && ch <= 70 || ch >= 97 && ch <= 102;
}
function hexToInt(ch) {
  if (ch >= 65 && ch <= 70) {
    return 10 + (ch - 65);
  }
  if (ch >= 97 && ch <= 102) {
    return 10 + (ch - 97);
  }
  return ch - 48;
}
pp$1.regexp_eatLegacyOctalEscapeSequence = function(state) {
  if (this.regexp_eatOctalDigit(state)) {
    var n1 = state.lastIntValue;
    if (this.regexp_eatOctalDigit(state)) {
      var n2 = state.lastIntValue;
      if (n1 <= 3 && this.regexp_eatOctalDigit(state)) {
        state.lastIntValue = n1 * 64 + n2 * 8 + state.lastIntValue;
      } else {
        state.lastIntValue = n1 * 8 + n2;
      }
    } else {
      state.lastIntValue = n1;
    }
    return true;
  }
  return false;
};
pp$1.regexp_eatOctalDigit = function(state) {
  var ch = state.current();
  if (isOctalDigit(ch)) {
    state.lastIntValue = ch - 48;
    state.advance();
    return true;
  }
  state.lastIntValue = 0;
  return false;
};
function isOctalDigit(ch) {
  return ch >= 48 && ch <= 55;
}
pp$1.regexp_eatFixedHexDigits = function(state, length) {
  var start = state.pos;
  state.lastIntValue = 0;
  for (var i2 = 0; i2 < length; ++i2) {
    var ch = state.current();
    if (!isHexDigit(ch)) {
      state.pos = start;
      return false;
    }
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return true;
};
var Token = function Token2(p) {
  this.type = p.type;
  this.value = p.value;
  this.start = p.start;
  this.end = p.end;
  if (p.options.locations) {
    this.loc = new SourceLocation(p, p.startLoc, p.endLoc);
  }
  if (p.options.ranges) {
    this.range = [p.start, p.end];
  }
};
var pp = Parser.prototype;
pp.next = function(ignoreEscapeSequenceInKeyword) {
  if (!ignoreEscapeSequenceInKeyword && this.type.keyword && this.containsEsc) {
    this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword);
  }
  if (this.options.onToken) {
    this.options.onToken(new Token(this));
  }
  this.lastTokEnd = this.end;
  this.lastTokStart = this.start;
  this.lastTokEndLoc = this.endLoc;
  this.lastTokStartLoc = this.startLoc;
  this.nextToken();
};
pp.getToken = function() {
  this.next();
  return new Token(this);
};
if (typeof Symbol !== "undefined") {
  pp[Symbol.iterator] = function() {
    var this$1$1 = this;
    return {
      next: function() {
        var token = this$1$1.getToken();
        return {
          done: token.type === types$1.eof,
          value: token
        };
      }
    };
  };
}
pp.nextToken = function() {
  var curContext = this.curContext();
  if (!curContext || !curContext.preserveSpace) {
    this.skipSpace();
  }
  this.start = this.pos;
  if (this.options.locations) {
    this.startLoc = this.curPosition();
  }
  if (this.pos >= this.input.length) {
    return this.finishToken(types$1.eof);
  }
  if (curContext.override) {
    return curContext.override(this);
  } else {
    this.readToken(this.fullCharCodeAtPos());
  }
};
pp.readToken = function(code2) {
  if (isIdentifierStart(code2, this.options.ecmaVersion >= 6) || code2 === 92) {
    return this.readWord();
  }
  return this.getTokenFromCode(code2);
};
pp.fullCharCodeAt = function(pos) {
  var code2 = this.input.charCodeAt(pos);
  if (code2 <= 55295 || code2 >= 56320) {
    return code2;
  }
  var next2 = this.input.charCodeAt(pos + 1);
  return next2 <= 56319 || next2 >= 57344 ? code2 : (code2 << 10) + next2 - 56613888;
};
pp.fullCharCodeAtPos = function() {
  return this.fullCharCodeAt(this.pos);
};
pp.skipBlockComment = function() {
  var startLoc = this.options.onComment && this.curPosition();
  var start = this.pos, end = this.input.indexOf("*/", this.pos += 2);
  if (end === -1) {
    this.raise(this.pos - 2, "Unterminated comment");
  }
  this.pos = end + 2;
  if (this.options.locations) {
    for (var nextBreak = void 0, pos = start; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1; ) {
      ++this.curLine;
      pos = this.lineStart = nextBreak;
    }
  }
  if (this.options.onComment) {
    this.options.onComment(
      true,
      this.input.slice(start + 2, end),
      start,
      this.pos,
      startLoc,
      this.curPosition()
    );
  }
};
pp.skipLineComment = function(startSkip) {
  var start = this.pos;
  var startLoc = this.options.onComment && this.curPosition();
  var ch = this.input.charCodeAt(this.pos += startSkip);
  while (this.pos < this.input.length && !isNewLine(ch)) {
    ch = this.input.charCodeAt(++this.pos);
  }
  if (this.options.onComment) {
    this.options.onComment(
      false,
      this.input.slice(start + startSkip, this.pos),
      start,
      this.pos,
      startLoc,
      this.curPosition()
    );
  }
};
pp.skipSpace = function() {
  loop: while (this.pos < this.input.length) {
    var ch = this.input.charCodeAt(this.pos);
    switch (ch) {
      case 32:
      case 160:
        ++this.pos;
        break;
      case 13:
        if (this.input.charCodeAt(this.pos + 1) === 10) {
          ++this.pos;
        }
      case 10:
      case 8232:
      case 8233:
        ++this.pos;
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        break;
      case 47:
        switch (this.input.charCodeAt(this.pos + 1)) {
          case 42:
            this.skipBlockComment();
            break;
          case 47:
            this.skipLineComment(2);
            break;
          default:
            break loop;
        }
        break;
      default:
        if (ch > 8 && ch < 14 || ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch))) {
          ++this.pos;
        } else {
          break loop;
        }
    }
  }
};
pp.finishToken = function(type, val) {
  this.end = this.pos;
  if (this.options.locations) {
    this.endLoc = this.curPosition();
  }
  var prevType = this.type;
  this.type = type;
  this.value = val;
  this.updateContext(prevType);
};
pp.readToken_dot = function() {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (next2 >= 48 && next2 <= 57) {
    return this.readNumber(true);
  }
  var next22 = this.input.charCodeAt(this.pos + 2);
  if (this.options.ecmaVersion >= 6 && next2 === 46 && next22 === 46) {
    this.pos += 3;
    return this.finishToken(types$1.ellipsis);
  } else {
    ++this.pos;
    return this.finishToken(types$1.dot);
  }
};
pp.readToken_slash = function() {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (this.exprAllowed) {
    ++this.pos;
    return this.readRegexp();
  }
  if (next2 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.slash, 1);
};
pp.readToken_mult_modulo_exp = function(code2) {
  var next2 = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  var tokentype = code2 === 42 ? types$1.star : types$1.modulo;
  if (this.options.ecmaVersion >= 7 && code2 === 42 && next2 === 42) {
    ++size2;
    tokentype = types$1.starstar;
    next2 = this.input.charCodeAt(this.pos + 2);
  }
  if (next2 === 61) {
    return this.finishOp(types$1.assign, size2 + 1);
  }
  return this.finishOp(tokentype, size2);
};
pp.readToken_pipe_amp = function(code2) {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (next2 === code2) {
    if (this.options.ecmaVersion >= 12) {
      var next22 = this.input.charCodeAt(this.pos + 2);
      if (next22 === 61) {
        return this.finishOp(types$1.assign, 3);
      }
    }
    return this.finishOp(code2 === 124 ? types$1.logicalOR : types$1.logicalAND, 2);
  }
  if (next2 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(code2 === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1);
};
pp.readToken_caret = function() {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (next2 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.bitwiseXOR, 1);
};
pp.readToken_plus_min = function(code2) {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (next2 === code2) {
    if (next2 === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
      this.skipLineComment(3);
      this.skipSpace();
      return this.nextToken();
    }
    return this.finishOp(types$1.incDec, 2);
  }
  if (next2 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.plusMin, 1);
};
pp.readToken_lt_gt = function(code2) {
  var next2 = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  if (next2 === code2) {
    size2 = code2 === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
    if (this.input.charCodeAt(this.pos + size2) === 61) {
      return this.finishOp(types$1.assign, size2 + 1);
    }
    return this.finishOp(types$1.bitShift, size2);
  }
  if (next2 === 33 && code2 === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45) {
    this.skipLineComment(4);
    this.skipSpace();
    return this.nextToken();
  }
  if (next2 === 61) {
    size2 = 2;
  }
  return this.finishOp(types$1.relational, size2);
};
pp.readToken_eq_excl = function(code2) {
  var next2 = this.input.charCodeAt(this.pos + 1);
  if (next2 === 61) {
    return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2);
  }
  if (code2 === 61 && next2 === 62 && this.options.ecmaVersion >= 6) {
    this.pos += 2;
    return this.finishToken(types$1.arrow);
  }
  return this.finishOp(code2 === 61 ? types$1.eq : types$1.prefix, 1);
};
pp.readToken_question = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  if (ecmaVersion2 >= 11) {
    var next2 = this.input.charCodeAt(this.pos + 1);
    if (next2 === 46) {
      var next22 = this.input.charCodeAt(this.pos + 2);
      if (next22 < 48 || next22 > 57) {
        return this.finishOp(types$1.questionDot, 2);
      }
    }
    if (next2 === 63) {
      if (ecmaVersion2 >= 12) {
        var next2$1 = this.input.charCodeAt(this.pos + 2);
        if (next2$1 === 61) {
          return this.finishOp(types$1.assign, 3);
        }
      }
      return this.finishOp(types$1.coalesce, 2);
    }
  }
  return this.finishOp(types$1.question, 1);
};
pp.readToken_numberSign = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  var code2 = 35;
  if (ecmaVersion2 >= 13 && this.pos < this.input.length - 1) {
    ++this.pos;
    code2 = this.fullCharCodeAtPos();
    if (isIdentifierStart(code2, true) || code2 === 92) {
      return this.finishToken(types$1.privateId, this.readWord1());
    }
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code2) + "'");
};
pp.getTokenFromCode = function(code2) {
  switch (code2) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46:
      return this.readToken_dot();
    // Punctuation tokens.
    case 40:
      ++this.pos;
      return this.finishToken(types$1.parenL);
    case 41:
      ++this.pos;
      return this.finishToken(types$1.parenR);
    case 59:
      ++this.pos;
      return this.finishToken(types$1.semi);
    case 44:
      ++this.pos;
      return this.finishToken(types$1.comma);
    case 91:
      ++this.pos;
      return this.finishToken(types$1.bracketL);
    case 93:
      ++this.pos;
      return this.finishToken(types$1.bracketR);
    case 123:
      ++this.pos;
      return this.finishToken(types$1.braceL);
    case 125:
      ++this.pos;
      return this.finishToken(types$1.braceR);
    case 58:
      ++this.pos;
      return this.finishToken(types$1.colon);
    case 96:
      if (this.options.ecmaVersion < 6) {
        break;
      }
      ++this.pos;
      return this.finishToken(types$1.backQuote);
    case 48:
      var next2 = this.input.charCodeAt(this.pos + 1);
      if (next2 === 120 || next2 === 88) {
        return this.readRadixNumber(16);
      }
      if (this.options.ecmaVersion >= 6) {
        if (next2 === 111 || next2 === 79) {
          return this.readRadixNumber(8);
        }
        if (next2 === 98 || next2 === 66) {
          return this.readRadixNumber(2);
        }
      }
    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57:
      return this.readNumber(false);
    // Quotes produce strings.
    case 34:
    case 39:
      return this.readString(code2);
    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47:
      return this.readToken_slash();
    case 37:
    case 42:
      return this.readToken_mult_modulo_exp(code2);
    case 124:
    case 38:
      return this.readToken_pipe_amp(code2);
    case 94:
      return this.readToken_caret();
    case 43:
    case 45:
      return this.readToken_plus_min(code2);
    case 60:
    case 62:
      return this.readToken_lt_gt(code2);
    case 61:
    case 33:
      return this.readToken_eq_excl(code2);
    case 63:
      return this.readToken_question();
    case 126:
      return this.finishOp(types$1.prefix, 1);
    case 35:
      return this.readToken_numberSign();
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code2) + "'");
};
pp.finishOp = function(type, size2) {
  var str2 = this.input.slice(this.pos, this.pos + size2);
  this.pos += size2;
  return this.finishToken(type, str2);
};
pp.readRegexp = function() {
  var escaped, inClass, start = this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(start, "Unterminated regular expression");
    }
    var ch = this.input.charAt(this.pos);
    if (lineBreak.test(ch)) {
      this.raise(start, "Unterminated regular expression");
    }
    if (!escaped) {
      if (ch === "[") {
        inClass = true;
      } else if (ch === "]" && inClass) {
        inClass = false;
      } else if (ch === "/" && !inClass) {
        break;
      }
      escaped = ch === "\\";
    } else {
      escaped = false;
    }
    ++this.pos;
  }
  var pattern = this.input.slice(start, this.pos);
  ++this.pos;
  var flagsStart = this.pos;
  var flags = this.readWord1();
  if (this.containsEsc) {
    this.unexpected(flagsStart);
  }
  var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
  state.reset(start, pattern, flags);
  this.validateRegExpFlags(state);
  this.validateRegExpPattern(state);
  var value = null;
  try {
    value = new RegExp(pattern, flags);
  } catch (e) {
  }
  return this.finishToken(types$1.regexp, { pattern, flags, value });
};
pp.readInt = function(radix, len, maybeLegacyOctalNumericLiteral) {
  var allowSeparators = this.options.ecmaVersion >= 12 && len === void 0;
  var isLegacyOctalNumericLiteral = maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;
  var start = this.pos, total = 0, lastCode = 0;
  for (var i2 = 0, e = len == null ? Infinity : len; i2 < e; ++i2, ++this.pos) {
    var code2 = this.input.charCodeAt(this.pos), val = void 0;
    if (allowSeparators && code2 === 95) {
      if (isLegacyOctalNumericLiteral) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals");
      }
      if (lastCode === 95) {
        this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore");
      }
      if (i2 === 0) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits");
      }
      lastCode = code2;
      continue;
    }
    if (code2 >= 97) {
      val = code2 - 97 + 10;
    } else if (code2 >= 65) {
      val = code2 - 65 + 10;
    } else if (code2 >= 48 && code2 <= 57) {
      val = code2 - 48;
    } else {
      val = Infinity;
    }
    if (val >= radix) {
      break;
    }
    lastCode = code2;
    total = total * radix + val;
  }
  if (allowSeparators && lastCode === 95) {
    this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits");
  }
  if (this.pos === start || len != null && this.pos - start !== len) {
    return null;
  }
  return total;
};
function stringToNumber(str2, isLegacyOctalNumericLiteral) {
  if (isLegacyOctalNumericLiteral) {
    return parseInt(str2, 8);
  }
  return parseFloat(str2.replace(/_/g, ""));
}
function stringToBigInt(str2) {
  if (typeof BigInt !== "function") {
    return null;
  }
  return BigInt(str2.replace(/_/g, ""));
}
pp.readRadixNumber = function(radix) {
  var start = this.pos;
  this.pos += 2;
  var val = this.readInt(radix);
  if (val == null) {
    this.raise(this.start + 2, "Expected number in radix " + radix);
  }
  if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
    val = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
  } else if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  return this.finishToken(types$1.num, val);
};
pp.readNumber = function(startsWithDot) {
  var start = this.pos;
  if (!startsWithDot && this.readInt(10, void 0, true) === null) {
    this.raise(start, "Invalid number");
  }
  var octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
  if (octal && this.strict) {
    this.raise(start, "Invalid number");
  }
  var next2 = this.input.charCodeAt(this.pos);
  if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next2 === 110) {
    var val$1 = stringToBigInt(this.input.slice(start, this.pos));
    ++this.pos;
    if (isIdentifierStart(this.fullCharCodeAtPos())) {
      this.raise(this.pos, "Identifier directly after number");
    }
    return this.finishToken(types$1.num, val$1);
  }
  if (octal && /[89]/.test(this.input.slice(start, this.pos))) {
    octal = false;
  }
  if (next2 === 46 && !octal) {
    ++this.pos;
    this.readInt(10);
    next2 = this.input.charCodeAt(this.pos);
  }
  if ((next2 === 69 || next2 === 101) && !octal) {
    next2 = this.input.charCodeAt(++this.pos);
    if (next2 === 43 || next2 === 45) {
      ++this.pos;
    }
    if (this.readInt(10) === null) {
      this.raise(start, "Invalid number");
    }
  }
  if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  var val = stringToNumber(this.input.slice(start, this.pos), octal);
  return this.finishToken(types$1.num, val);
};
pp.readCodePoint = function() {
  var ch = this.input.charCodeAt(this.pos), code2;
  if (ch === 123) {
    if (this.options.ecmaVersion < 6) {
      this.unexpected();
    }
    var codePos = ++this.pos;
    code2 = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
    ++this.pos;
    if (code2 > 1114111) {
      this.invalidStringToken(codePos, "Code point out of bounds");
    }
  } else {
    code2 = this.readHexChar(4);
  }
  return code2;
};
pp.readString = function(quote2) {
  var out = "", chunkStart = ++this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(this.start, "Unterminated string constant");
    }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === quote2) {
      break;
    }
    if (ch === 92) {
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(false);
      chunkStart = this.pos;
    } else if (ch === 8232 || ch === 8233) {
      if (this.options.ecmaVersion < 10) {
        this.raise(this.start, "Unterminated string constant");
      }
      ++this.pos;
      if (this.options.locations) {
        this.curLine++;
        this.lineStart = this.pos;
      }
    } else {
      if (isNewLine(ch)) {
        this.raise(this.start, "Unterminated string constant");
      }
      ++this.pos;
    }
  }
  out += this.input.slice(chunkStart, this.pos++);
  return this.finishToken(types$1.string, out);
};
var INVALID_TEMPLATE_ESCAPE_ERROR = {};
pp.tryReadTemplateToken = function() {
  this.inTemplateElement = true;
  try {
    this.readTmplToken();
  } catch (err) {
    if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
      this.readInvalidTemplateToken();
    } else {
      throw err;
    }
  }
  this.inTemplateElement = false;
};
pp.invalidStringToken = function(position, message) {
  if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
    throw INVALID_TEMPLATE_ESCAPE_ERROR;
  } else {
    this.raise(position, message);
  }
};
pp.readTmplToken = function() {
  var out = "", chunkStart = this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(this.start, "Unterminated template");
    }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === 96 || ch === 36 && this.input.charCodeAt(this.pos + 1) === 123) {
      if (this.pos === this.start && (this.type === types$1.template || this.type === types$1.invalidTemplate)) {
        if (ch === 36) {
          this.pos += 2;
          return this.finishToken(types$1.dollarBraceL);
        } else {
          ++this.pos;
          return this.finishToken(types$1.backQuote);
        }
      }
      out += this.input.slice(chunkStart, this.pos);
      return this.finishToken(types$1.template, out);
    }
    if (ch === 92) {
      out += this.input.slice(chunkStart, this.pos);
      out += this.readEscapedChar(true);
      chunkStart = this.pos;
    } else if (isNewLine(ch)) {
      out += this.input.slice(chunkStart, this.pos);
      ++this.pos;
      switch (ch) {
        case 13:
          if (this.input.charCodeAt(this.pos) === 10) {
            ++this.pos;
          }
        case 10:
          out += "\n";
          break;
        default:
          out += String.fromCharCode(ch);
          break;
      }
      if (this.options.locations) {
        ++this.curLine;
        this.lineStart = this.pos;
      }
      chunkStart = this.pos;
    } else {
      ++this.pos;
    }
  }
};
pp.readInvalidTemplateToken = function() {
  for (; this.pos < this.input.length; this.pos++) {
    switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break;
      case "$":
        if (this.input[this.pos + 1] !== "{") {
          break;
        }
      // fall through
      case "`":
        return this.finishToken(types$1.invalidTemplate, this.input.slice(this.start, this.pos));
      case "\r":
        if (this.input[this.pos + 1] === "\n") {
          ++this.pos;
        }
      // fall through
      case "\n":
      case "\u2028":
      case "\u2029":
        ++this.curLine;
        this.lineStart = this.pos + 1;
        break;
    }
  }
  this.raise(this.start, "Unterminated template");
};
pp.readEscapedChar = function(inTemplate) {
  var ch = this.input.charCodeAt(++this.pos);
  ++this.pos;
  switch (ch) {
    case 110:
      return "\n";
    // 'n' -> '\n'
    case 114:
      return "\r";
    // 'r' -> '\r'
    case 120:
      return String.fromCharCode(this.readHexChar(2));
    // 'x'
    case 117:
      return codePointToString(this.readCodePoint());
    // 'u'
    case 116:
      return "	";
    // 't' -> '\t'
    case 98:
      return "\b";
    // 'b' -> '\b'
    case 118:
      return "\v";
    // 'v' -> '\u000b'
    case 102:
      return "\f";
    // 'f' -> '\f'
    case 13:
      if (this.input.charCodeAt(this.pos) === 10) {
        ++this.pos;
      }
    // '\r\n'
    case 10:
      if (this.options.locations) {
        this.lineStart = this.pos;
        ++this.curLine;
      }
      return "";
    case 56:
    case 57:
      if (this.strict) {
        this.invalidStringToken(
          this.pos - 1,
          "Invalid escape sequence"
        );
      }
      if (inTemplate) {
        var codePos = this.pos - 1;
        this.invalidStringToken(
          codePos,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (ch >= 48 && ch <= 55) {
        var octalStr = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0];
        var octal = parseInt(octalStr, 8);
        if (octal > 255) {
          octalStr = octalStr.slice(0, -1);
          octal = parseInt(octalStr, 8);
        }
        this.pos += octalStr.length - 1;
        ch = this.input.charCodeAt(this.pos);
        if ((octalStr !== "0" || ch === 56 || ch === 57) && (this.strict || inTemplate)) {
          this.invalidStringToken(
            this.pos - 1 - octalStr.length,
            inTemplate ? "Octal literal in template string" : "Octal literal in strict mode"
          );
        }
        return String.fromCharCode(octal);
      }
      if (isNewLine(ch)) {
        if (this.options.locations) {
          this.lineStart = this.pos;
          ++this.curLine;
        }
        return "";
      }
      return String.fromCharCode(ch);
  }
};
pp.readHexChar = function(len) {
  var codePos = this.pos;
  var n = this.readInt(16, len);
  if (n === null) {
    this.invalidStringToken(codePos, "Bad character escape sequence");
  }
  return n;
};
pp.readWord1 = function() {
  this.containsEsc = false;
  var word = "", first = true, chunkStart = this.pos;
  var astral = this.options.ecmaVersion >= 6;
  while (this.pos < this.input.length) {
    var ch = this.fullCharCodeAtPos();
    if (isIdentifierChar(ch, astral)) {
      this.pos += ch <= 65535 ? 1 : 2;
    } else if (ch === 92) {
      this.containsEsc = true;
      word += this.input.slice(chunkStart, this.pos);
      var escStart = this.pos;
      if (this.input.charCodeAt(++this.pos) !== 117) {
        this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX");
      }
      ++this.pos;
      var esc = this.readCodePoint();
      if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral)) {
        this.invalidStringToken(escStart, "Invalid Unicode escape");
      }
      word += codePointToString(esc);
      chunkStart = this.pos;
    } else {
      break;
    }
    first = false;
  }
  return word + this.input.slice(chunkStart, this.pos);
};
pp.readWord = function() {
  var word = this.readWord1();
  var type = types$1.name;
  if (this.keywords.test(word)) {
    var kw2 = getKeyword(word);
    if (!this.containsEsc || kw2 !== types$1._in && kw2 !== types$1._instanceof) {
      type = kw2;
    }
  }
  return this.finishToken(type, word);
};
var version = "8.19.2";
Parser.acorn = {
  Parser,
  version,
  defaultOptions,
  Position,
  SourceLocation,
  getLineInfo,
  Node,
  TokenType,
  tokTypes: types$1,
  keywordTypes: keywords,
  TokContext,
  tokContexts: types,
  isIdentifierChar,
  isIdentifierStart,
  Token,
  isNewLine,
  lineBreak,
  lineBreakG,
  nonASCIIwhitespace
};
function parse3(input, options) {
  return Parser.parse(input, options);
}
function tokenizer2(input, options) {
  return Parser.tokenizer(input, options);
}

// src/budget.js
var LOAD = 4500;
var EDIT = 5e3;
var LOST = 1e9;
var DEEP = 5e4;
var SHALLOW = 1e3;
var MANY = 4e6;
var trail = { deep: DEEP, made: 0, pulse: null };
function begin(pulse) {
  trail.deep = DEEP;
  trail.made = 0;
  trail.pulse = pulse;
}
function count() {
  const n = ++trail.made;
  if ((n & 4095) === 0) {
    if (n > MANY) trail.deep = SHALLOW;
    trail.pulse?.();
  }
}
var TooLong = class extends Error {
  constructor() {
    super("Stopped: this took too long.");
  }
};
var until = Infinity;
var left = 0;
function within(end, f) {
  const was = until;
  until = Math.min(was, end);
  left = 0;
  try {
    return f();
  } finally {
    until = was;
  }
}
var late = () => until !== Infinity && Date.now() > until;
function spend(n) {
  left -= n + 20;
  if (left < 0) {
    left = 5e4;
    if (late()) throw new TooLong();
  }
}
var full = (() => {
  try {
    if (typeof process !== "undefined" && process.getBuiltinModule) {
      const v8 = process.getBuiltinModule("v8"), most2 = v8.getHeapStatistics().heap_size_limit;
      return () => v8.getHeapStatistics().used_heap_size / most2;
    }
    if (globalThis.performance?.memory?.jsHeapSizeLimit) return () => performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit;
  } catch {
  }
  return () => void 0;
})();
var TURNS = full() === void 0 ? 15e6 : 2e7;
var spent = typeof process !== "undefined" && process.cpuUsage ? () => {
  const c = process.cpuUsage();
  return (c.user + c.system) / 1e3;
} : Date.now;
function watch() {
  let busy = 0, at2 = Date.now(), ran = spent(), looked = 0;
  return {
    // Time between two events of a page is not work, so one stretch never counts for much.
    look() {
      const now2 = Date.now();
      if (until !== Infinity && now2 > until) throw new TooLong();
      if (now2 - at2 < 10) return;
      const cpu = spent();
      busy += Math.min(now2 - at2, cpu - ran, 500);
      at2 = now2;
      ran = cpu;
      if (busy > LOAD) throw new Error(`Stopped: following every step of this program takes more than ${LOAD / 1e3} seconds.`);
      if (now2 - looked > 100) {
        looked = now2;
        const f = full();
        if (f > 0.6) trail.deep = SHALLOW;
        if (f > 0.85) throw new Error("Stopped: following every step of this program takes too much memory.");
      }
    },
    fresh() {
      busy = 0;
      at2 = Date.now();
      ran = spent();
    }
  };
}

// src/regex.js
var RP = RegExp.prototype;
var SP = String.prototype;
var R = RegExp;
var exec = RP.exec;
var own = {};
var FLAGS = [];
for (const [f, k] of [["g", "global"], ["i", "ignoreCase"], ["m", "multiline"], ["s", "dotAll"], ["u", "unicode"], ["v", "unicodeSets"], ["y", "sticky"]]) {
  const get = Object.getOwnPropertyDescriptor(RP, k)?.get;
  if (get) FLAGS.push([f, get]);
}
var source = Object.getOwnPropertyDescriptor(RP, "source").get;
for (const k of ["match", "matchAll", "replace", "replaceAll", "split"]) own[k] = [SP[k], Symbol[k === "replaceAll" ? "replace" : k], RP[Symbol[k === "replaceAll" ? "replace" : k]]];
var builtin = (k, p) => {
  if (!own[k] || SP[k] !== own[k][0]) return false;
  if (typeof p === "string") return true;
  try {
    source.call(p);
  } catch {
    return false;
  }
  return p !== RP && p.exec === exec && p[own[k][1]] === own[k][2];
};
var flagsOf = (p) => {
  let s = "";
  for (const [f, get] of FLAGS) if (get.call(p)) s += f;
  return s;
};
var copies = /* @__PURE__ */ new Map();
function copy(p, add, drop) {
  const src = typeof p === "string" ? p : source.call(p), flags = (typeof p === "string" ? "" : flagsOf(p)).replace(drop, "") + add, key = flags + "/" + src;
  let c = copies.get(key);
  if (c === void 0) {
    if (copies.size > 500) copies.clear();
    try {
      c = new R(src, flags);
    } catch {
      c = null;
    }
    copies.set(key, c);
  }
  return c;
}
var from = (c, text, i2) => {
  c.lastIndex = i2;
  return exec.call(c, text);
};
var wide = FLAGS.filter(([f]) => f === "u" || f === "v");
var next = (c, text, i2) => i2 + (wide.some(([, get]) => get.call(c)) && text.codePointAt(i2) > 65535 ? 2 : 1);
function spans(p, text, at2, whole2) {
  const c = copy(p, "dy", /[gy]/g), m = c && from(c, text, at2);
  return m && m[0] === whole2 ? m.indices : [[at2, at2 + whole2.length]];
}
function trace(m, groups, p, text, at2, cut2) {
  const s = typeof p === "string" ? [[at2, at2 + m[0].length]] : spans(p, text, at2, m[0]);
  const one = (x, r) => r && x === text.slice(r[0], r[1]) ? cut2(r[0], r[1]) : x;
  for (let i2 = 0; i2 < m.length; i2++) m[i2] = one(m[i2], s[i2]);
  if (groups && s.groups) for (const k of Object.keys(s.groups)) groups[k] = one(groups[k], s.groups[k]);
  return m;
}
function traceResult(m, p, text, cut2, input) {
  if (!m) return m;
  trace(m, m.groups, typeof p === "string" ? new R(p) : p, text, m.index, cut2);
  m.input = input;
  return m;
}
function traceAll(found, p, text, cut2) {
  const c = found && copy(p, "", /$^/);
  if (!c) return found;
  const out = [];
  let at2 = 0, m;
  while (out.length < found.length && (m = from(c, text, at2))) {
    if (m[0] !== found[out.length]) return found;
    out.push(cut2(m.index, m.index + m[0].length));
    at2 = m[0] ? c.lastIndex : next(c, text, c.lastIndex);
  }
  return out.length === found.length ? out : found;
}
function traceEach(it, p, text, cut2, input) {
  const step2 = it.next, q = typeof p === "string" ? p : copy(p, "", /$^/);
  Object.defineProperty(it, "next", { configurable: true, writable: true, value() {
    const r = step2.call(this);
    if (!r.done && q !== null) traceResult(r.value, q, text, cut2, input);
    return r;
  } });
  return it;
}
function splitAt(parts, p, text, cut2) {
  const c = copy(p, "dg", /[gy]/g), out = [], limit = parts.length;
  if (!c || !text) return text ? parts : parts.map(() => cut2(0, 0));
  let p0 = 0, q = 0, m;
  while (out.length < limit && q < text.length && (m = from(c, text, q)) && m.index < text.length) {
    const e = Math.min(c.lastIndex, text.length);
    if (e === p0) {
      q = next(c, text, Math.max(q, m.index));
      continue;
    }
    out.push([p0, m.index], ...m.indices.slice(1));
    p0 = q = e;
  }
  if (out.length < limit) out.push([p0, text.length]);
  return parts.map((x, i2) => {
    const r = out[i2];
    return r && x === text.slice(r[0], r[1]) ? cut2(r[0], r[1]) : x;
  });
}
function template(s) {
  const re = /\$(?:([$&`'])|(\d\d?)|<([^>]*)>)/g, out = [];
  let m;
  while (m = from(re, s, re.lastIndex)) out.push({ s: m.index, e: re.lastIndex, c: m[1], d: m[2], name: m[3] });
  return out;
}

// src/functext.js
var FP = Function.prototype;
var native = FP.toString;
var rawText = (f) => Reflect.apply(native, f, []);
var SIGN = "@" + Math.random().toString(36).slice(2, 8) + ":";
var NOTE = new RegExp(`/\\*${SIGN}(\\d+):(\\d+)-(\\d+)\\*/\\}$`);
var homes = /* @__PURE__ */ new Map();
var last = 0;
function home(source2) {
  for (const [id2, ref2] of last % 50 ? [] : homes) if (!ref2.deref()) homes.delete(id2);
  const h = { id: ++last, source: source2 };
  homes.set(h.id, new WeakRef(h));
  return h;
}
var noteFor = (h, start, end) => `/*${SIGN}${h.id}:${start}-${end}*/`;
var spot = (text) => {
  const m = NOTE.exec(text.slice(-90)), h = m && homes.get(+m[1])?.deref();
  return h ? { home: h, start: +m[2], end: +m[3] } : null;
};
var written = (f) => typeof f === "function" ? spot(rawText(f)) : null;
var stands = /* @__PURE__ */ new WeakMap();
var BOUND = FP.bind.call(() => {
});
var standFor = (f, g) => {
  stands.set(f, g);
  return f;
};
var asBound = (f) => standFor(f, BOUND);
var alive = /* @__PURE__ */ new Set();
var before = null;
var inside = false;
var posed = { toString() {
  if (inside) return Reflect.apply(native, this, arguments);
  inside = true;
  try {
    const was = before?.value ?? native, f = this === posed ? was : stands.get(this) ?? this;
    const text = Reflect.apply(was, f, arguments), at2 = typeof text === "string" && spot(text);
    return at2 ? at2.home.source.slice(at2.start, at2.end) : text;
  } finally {
    inside = false;
  }
} }.toString;
var now = () => Object.getOwnPropertyDescriptor(FP, "toString");
function pose() {
  const own4 = {}, d = now();
  if (!d || typeof d.value !== "function" || !d.configurable && !d.writable) return () => {
  };
  if (!alive.size) before = d;
  if (d.value !== posed && (!alive.size || written(d.value))) Object.defineProperty(FP, "toString", { ...before, value: posed });
  alive.add(own4);
  return () => {
    if (!alive.delete(own4) || alive.size) return;
    const d2 = now(), was = before;
    before = null;
    if (d2?.value === posed || written(d2?.value)) Object.defineProperty(FP, "toString", was);
  };
}
var posing = (f) => {
  const end = pose();
  try {
    return f();
  } finally {
    end();
  }
};
function apart(f) {
  const end = pose(), d = now();
  try {
    if (d?.configurable && alive.size) Object.defineProperty(FP, "toString", { ...d, value: posed });
    return f();
  } finally {
    try {
      Object.defineProperty(FP, "toString", d);
    } catch {
    }
    end();
  }
}

// src/json.js
var own2 = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var isNode = (x) => x instanceof N;
var open = (x) => typeof x === "object" && x !== null && !isNode(x);
var enc = (x) => JSON.stringify(x).slice(1, -1);
var dec = (x) => JSON.parse('"' + x + '"');
function respell(raw, text) {
  const at2 = [0], was = dec(raw);
  let i2 = 0;
  while (i2 < raw.length) {
    i2 += raw[i2] !== "\\" ? 1 : raw[i2 + 1] === "u" ? 6 : 2;
    at2.push(i2);
  }
  let s = 0, e = 0;
  while (s < was.length && s < text.length && was[s] === text[s]) s++;
  while (e < was.length - s && e < text.length - s && was[was.length - 1 - e] === text[text.length - 1 - e]) e++;
  const out = raw.slice(0, at2[s]) + enc(text.slice(s, text.length - e)) + raw.slice(at2[was.length - e]);
  return dec(out) === text ? out : enc(text);
}
var WAYS = {
  enc: { f: enc, back: (n, t) => {
    try {
      const x = dec(t);
      return enc(x) === t ? x : null;
    } catch {
      return null;
    }
  } },
  dec: { f: (x) => {
    try {
      return dec(x);
    } catch {
      return NaN;
    }
  }, back: (n, t) => respell(n.src.v, t) }
};
function through(way, n, v) {
  if (n.t === "k") return K(v);
  if (n.t === "fmt" && n.v === v) return n;
  if (n.t === "map" && n.way !== way && n.src.v === v) return n.src;
  return mk("map", v, { src: n, way, ...WAYS[way] });
}
function recode(way, n, v) {
  const ps = flat(n);
  if (ps.length > 1) {
    try {
      const vs = ps.map((p) => WAYS[way].f(p.v));
      if (vs.join("") === v) return cat(ps.map((p, i2) => through(way, p, vs[i2])));
    } catch {
    }
  }
  return through(way, ps.length === 1 ? ps[0] : n, v);
}
var number = (s) => /^-?(0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?$/.test(s) ? Number(s) : NaN;
function parsedNumber(n, v) {
  const p = flat(n);
  if (p.length === 1 && p[0].t === "fmt" && p[0].plain && Object.is(p[0].num.v, v)) return p[0].num;
  return mk("parse", v, { str: n, f: number, data: true });
}
function walk(s, holder, leaf) {
  const stack = [];
  let f = { o: holder, list: false, k: "", named: true }, i2 = 0;
  const done = () => {
    if (f.list) f.k++;
    else f.named = false;
  };
  while (i2 < s.length) {
    const c = s.charCodeAt(i2);
    if (c === 123 || c === 91) {
      const v = f.o && own2(f.o, f.k) ? f.o[f.k] : null;
      stack.push(f);
      f = { o: open(v) ? v : null, list: c === 91, k: c === 91 ? 0 : "", named: false };
      i2++;
    } else if (c === 125 || c === 93) {
      f = stack.pop();
      done();
      i2++;
    } else if (c === 34) {
      let j = i2 + 1, d, esc = false;
      while ((d = s.charCodeAt(j)) !== 34) if (d === 92) {
        esc = true;
        j += 2;
      } else j++;
      const raw = s.slice(i2 + 1, j), v = esc ? dec(raw) : raw;
      if (f.list || f.named) {
        if (f.o) leaf(f.o, f.k, v, i2, j + 1);
        done();
      } else {
        f.k = v;
        f.named = true;
      }
      i2 = j + 1;
    } else if (c === 44 || c === 58 || c <= 32) i2++;
    else {
      let j = i2 + 1, d;
      while (j < s.length && (d = s.charCodeAt(j)) > 32 && d !== 44 && d !== 93 && d !== 125) j++;
      if (f.o) leaf(f.o, f.k, c === 116 ? true : c === 102 ? false : c === 110 ? null : Number(s.slice(i2, j)), i2, j);
      done();
      i2 = j;
    }
  }
}
var givesSource = (() => {
  let yes = false;
  JSON.parse("1", (k, v, c) => {
    yes = !!c && own2(c, "source");
  });
  return yes;
})();
function revive(holder, reviver, notes, invoke) {
  const go = (h, k, note2) => {
    const v = h[k], asWritten = !!note2 && Object.is(note2.v, u(v));
    if (open(v)) {
      const kids5 = asWritten ? notes.get(v) : null;
      const visit = (p) => {
        const r = go(v, p, kids5?.get(p));
        if (u(r) === void 0) Reflect.deleteProperty(v, p);
        else Reflect.defineProperty(v, p, { value: r, writable: true, enumerable: true, configurable: true });
      };
      if (Array.isArray(v)) for (let i2 = 0, n = v.length; i2 < n; i2++) visit(String(i2));
      else for (const p of Object.keys(v)) visit(p);
    }
    return invoke(reviver, h, givesSource ? [k, v, asWritten && note2.src !== void 0 ? { source: note2.src } : {}] : [k, v]);
  };
  return go(holder, "", notes.get(holder).get(""));
}
function traceParse(x, reviver, invoke) {
  const s = u(x), root3 = { "": JSON.parse(s) }, revives = typeof reviver === "function", traced = isNode(x);
  if (!traced && !revives) return root3[""];
  walk(s, root3, (o, k, v, a, b) => {
    if (!traced || typeof v !== "string" && typeof v !== "number" || !own2(o, k) || !Object.is(u(o[k]), v)) return;
    if (typeof v === "number") {
      const n2 = slice(x, a, b);
      if (n2.t !== "k") o[k] = parsedNumber(n2, v);
      return;
    }
    const n = v === "" && (x.t === "lit" || x.t === "sub") ? mk("sub", "", x.t === "sub" ? { src: x.src, s: x.s + a + 1, e: x.s + a + 1 } : { src: x, s: a + 1, e: a + 1 }) : slice(x, a + 1, b - 1);
    if (n.t !== "k") o[k] = recode("dec", n, v);
  });
  if (!revives) return root3[""];
  const notes = /* @__PURE__ */ new Map(), note2 = (o, k, r) => {
    let m = notes.get(o);
    if (!m) notes.set(o, m = /* @__PURE__ */ new Map());
    m.set(String(k), r);
  };
  const objects = [root3];
  while (objects.length) {
    const o = objects.pop();
    notes.set(o, notes.get(o) || /* @__PURE__ */ new Map());
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (open(v)) {
        note2(o, k, { v });
        objects.push(v);
      }
    }
  }
  walk(s, root3, (o, k, v, a, b) => {
    if (own2(o, k) && Object.is(u(o[k]), v)) note2(o, k, { v, src: traced ? slice(x, a, b) : s.slice(a, b) });
  });
  return revive(root3, reviver, notes, invoke);
}
var { toJSON, toISOString } = Date.prototype;
var calls = 0;
var salt = Math.random().toString(36).slice(2);
var jsonNumber = (x) => Number.isFinite(x) ? String(x) : "null";
function written2(n) {
  if (typeof n.v === "number") return Number.isFinite(n.v) ? [mk("fmt", jsonNumber(n.v), { num: n, f: jsonNumber, plain: true })] : ["null"];
  if (typeof n.v === "string") return ['"', recode("enc", n, enc(n.v)), '"'];
  return [str(n)];
}
function picker(list2) {
  const keys = [...new Set(list2.map((k) => typeof k === "string" || typeof k === "number" || k instanceof String || k instanceof Number ? String(k) : null).filter((k) => k !== null))];
  if (Object.keys(Object.fromEntries(keys.map((k) => [k, 0]))).some((k, i2) => k !== keys[i2])) return null;
  const made2 = /* @__PURE__ */ new Map();
  return (v) => {
    if (!open(v) || Array.isArray(v) || v instanceof String || v instanceof Number || v instanceof Boolean || Object.prototype.toString.call(v) === "[object BigInt]" || JSON.isRawJSON?.(v)) return v;
    if (made2.has(v)) return made2.get(v);
    const o = Object.create(Object.getPrototypeOf(v));
    made2.set(v, o);
    for (const k of keys) Object.defineProperty(o, k, { value: v[k], enumerable: true });
    return o;
  };
}
function traceStringify(a, invoke) {
  const tag = `@bw${salt}${++calls}:`, found = [];
  const mark2 = (v) => !isNode(v) ? v : typeof v.v === "string" || typeof v.v === "number" || typeof v.v === "boolean" ? tag + (found.push(v) - 1) + "@" : v.v;
  let by = a[1], hold = (x) => x, r;
  const seen = (o, k, v) => {
    const d = typeof v === "string" && open(o) && !wraps.has(o) ? Object.getOwnPropertyDescriptor(o, k)?.value : null;
    if (!open(d) || wraps.has(d) || !(d instanceof Date) || d.toJSON !== toJSON || d.toISOString !== toISOString) return v;
    const n = invoke(toISOString, d, []);
    return isNode(n) && n.v === v ? n : v;
  };
  if (typeof by === "function") r = function(k, v) {
    return mark2(invoke(by, this, [k, seen(this, k, v)]));
  };
  else if (Array.isArray(by)) {
    by = by.map(u);
    const pick = picker(by);
    if (pick) r = function(k, v) {
      return pick(mark2(seen(this, k, v)));
    };
    else {
      r = by;
      hold = mark2;
    }
  } else r = function(k, v) {
    return mark2(seen(this, k, v));
  };
  const was = N.hold;
  let out;
  N.hold = hold;
  try {
    out = JSON.stringify(a[0], r, u(a[2]));
  } finally {
    N.hold = was;
  }
  if (out === void 0 || !found.length) return out;
  const parts = out.split(new RegExp(`"${tag}(\\d+)@"`)), all3 = [];
  parts.forEach((p, i2) => {
    if (i2 % 2) all3.push(...written2(found[p]));
    else if (p) all3.push(p);
  });
  return all3.some(isNode) ? cat(all3) : all3.join("");
}
var native2 = (f) => typeof f === "function" && /\[native code\]/.test(rawText(f));
function ordinary(x) {
  if (wraps.has(x)) return false;
  for (let p = Object.getPrototypeOf(x); p; p = Object.getPrototypeOf(p)) {
    const c = Object.getOwnPropertyDescriptor(p, "constructor")?.value;
    if (native2(c) && c.name !== "Object") return false;
  }
  return !/^\[object (?!Object|Arguments)/.test(Object.prototype.toString.call(x)) || own2(Object.getPrototypeOf(x) || {}, "constructor");
}
function strip(x, plain2, kept) {
  if (isNode(x)) return x.v;
  if (!open(x)) return x;
  if (plain2.has(x)) return plain2.get(x);
  const map = x instanceof Map, set = x instanceof Set, arr = Array.isArray(x);
  if (wraps.has(x) || !map && !set && !arr && !ordinary(x)) return x;
  const copy2 = map ? /* @__PURE__ */ new Map() : set ? /* @__PURE__ */ new Set() : arr ? new Array(x.length) : {}, note2 = [];
  plain2.set(x, copy2);
  if (map) for (const [k, v] of Map.prototype.entries.call(x)) {
    note2.push([k, v]);
    copy2.set(strip(k, plain2, kept), strip(v, plain2, kept));
  }
  else if (set) for (const v of Set.prototype.values.call(x)) {
    note2.push([v, v]);
    copy2.add(strip(v, plain2, kept));
  }
  else for (const k of Object.keys(x)) {
    const v = x[k];
    note2.push([k, v]);
    Object.defineProperty(copy2, k, { value: strip(v, plain2, kept), writable: true, enumerable: true, configurable: true });
  }
  kept.set(x, note2);
  return copy2;
}
function restore(x, clone, kept, done) {
  const note2 = open(x) && !done.has(x) && kept.get(x);
  if (!note2 || !open(clone)) return;
  done.add(x);
  if (clone instanceof Map) {
    const now2 = [...clone];
    note2.forEach(([k, v], i2) => {
      restore(k, now2[i2][0], kept, done);
      if (!isNode(v)) restore(v, now2[i2][1], kept, done);
      else if (Object.is(now2[i2][1], v.v)) clone.set(now2[i2][0], v);
    });
  } else if (clone instanceof Set) {
    const now2 = [...clone];
    note2.forEach(([v], i2) => restore(v, now2[i2], kept, done));
  } else for (const [k, v] of note2) if (own2(clone, k)) {
    if (!isNode(v)) restore(v, clone[k], kept, done);
    else if (Object.is(clone[k], v.v)) clone[k] = v;
  }
}
function traceClone(f, self, a) {
  if (!a.length) return f.call(self);
  const x = a[0], kept = /* @__PURE__ */ new Map(), clone = f.call(self, strip(x, /* @__PURE__ */ new Map(), kept), ...a.slice(1).map((y) => deep(y)));
  if (isNode(x)) return x;
  restore(x, clone, kept, /* @__PURE__ */ new Set());
  return clone;
}
function keepJson(special, { invoke, text, window: G }) {
  special.set(JSON.parse, (self, a) => {
    const t = text(a[0]);
    return traceParse(t, a[1], invoke);
  });
  special.set(JSON.stringify, (self, a) => traceStringify(a, invoke));
  for (const f of /* @__PURE__ */ new Set([globalThis.structuredClone, G?.structuredClone])) if (typeof f === "function") special.set(f, (self, a) => traceClone(f, G && f === G.structuredClone ? G : void 0, a));
}

// src/bytes.js
var KINDS = { Int8: 1, Uint8: 1, Uint8Clamped: 1, Int16: 2, Uint16: 2, Int32: 4, Uint32: 4, Float16: 2, Float32: 4, Float64: 8, BigInt64: 8, BigUint64: 8 };
var LIMITS = { Int8: [-128, 127], Uint8: [0, 255], Uint8Clamped: [0, 255], Int16: [-32768, 32767], Uint16: [0, 65535], Int32: [-2147483648, 2147483647], Uint32: [0, 4294967295], BigInt64: [-(2n ** 63n), 2n ** 63n - 1n], BigUint64: [0n, 2n ** 64n - 1n] };
var pad = new DataView(new ArrayBuffer(8));
var room = new Uint8Array(pad.buffer);
var clamped = new Uint8ClampedArray(1);
var LOW = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
function store(kind, x, low) {
  if (kind === "Uint8Clamped") {
    clamped[0] = x;
    room[0] = clamped[0];
  } else pad["set" + kind](0, x, low);
}
var fetch = (kind, low) => pad["get" + (kind === "Uint8Clamped" ? "Uint8" : kind)](0, low);
var FITS = Object.fromEntries(Object.keys(KINDS).map((k) => [k, (x) => {
  store(k, x);
  return fetch(k);
}]));
var kindOf = (name) => name?.replace("Array", "");
function createBytes(tells) {
  const notes = /* @__PURE__ */ new WeakMap();
  const sound = (kind, n) => n instanceof N && typeof n.v === (kind.startsWith("Big") ? "bigint" : "number");
  function write(buf, i2, kind, low, n) {
    let s = notes.get(buf);
    const good = sound(kind, n), size2 = KINDS[kind];
    if (!good && !s) return;
    if (!s) notes.set(buf, s = { at: [], one: size2 });
    if (s.one !== size2 || i2 % size2) {
      s.one = 0;
      for (let j = Math.max(i2 - 7, 0); j < i2 + size2; j++) {
        const r = s.at[j];
        if (r && j + r.size > i2) delete s.at[j];
      }
    }
    if (good) s.at[i2] = { n, i: i2, kind, low, size: size2 };
    else delete s.at[i2];
  }
  function read3(buf, i2, kind, low, v) {
    const s = notes.get(buf);
    if (!s) return v;
    const size2 = KINDS[kind], r = s.at[i2];
    if (r && r.size === size2 && r.kind === kind && (size2 === 1 || r.low === low)) {
      const same2 = Object.is(r.n.v, v);
      if (!same2 && !Object.is(FITS[kind](r.n.v), v)) return v;
      if (same2 && !tells) return r.n;
      return r.out?.v === v ? r.out : r.out = mk("fn", v, { args: [r.n], f: FITS[kind], fits: LIMITS[kind], kind });
    }
    const all3 = [];
    if (s.one === size2 && i2 % size2 === 0) {
      if (r) all3.push(r);
    } else for (let j = Math.max(i2 - 7, 0); j < i2 + size2; j++) {
      const r2 = s.at[j];
      if (r2 && j + r2.size > i2) all3.push(r2);
    }
    if (!all3.length) return v;
    const base = new Uint8Array(buf, i2, size2).slice();
    const f = (...xs) => {
      const out = base.slice();
      all3.forEach((r2, k) => {
        store(r2.kind, xs[k], r2.low);
        for (let j = 0; j < r2.size; j++) {
          const to = r2.i + j - i2;
          if (to >= 0 && to < size2) out[to] = room[j];
        }
      });
      room.set(out);
      return fetch(kind, low);
    };
    return Object.is(f(...all3.map((r2) => r2.n.v)), v) ? mk("fn", v, { args: all3.map((r2) => r2.n), f }) : v;
  }
  return {
    write,
    read: read3,
    has: (buf) => notes.has(buf),
    forget: (buf) => notes.delete(buf),
    /** A new buffer that starts with a copy of these bytes. */
    copy(from2, start, to) {
      const s = notes.get(from2);
      if (s) {
        for (const r of s.at) if (r && r.i >= start && r.i + r.size <= start + to.byteLength) write(to, r.i - start, r.kind, r.low, r.n);
      }
    }
  };
}
function byteMethods({ G, def, plain: plain2, bytes, put, at: at2, invoke, letter, code: code2, op: op2, cat: cat2 }) {
  const DV = DataView.prototype, has = (x) => x instanceof N, index = (x) => Math.trunc(u(x)) || 0;
  for (const kind of Object.keys(KINDS)) if (DV["set" + kind]) {
    def(DV, "set" + kind, (self, a, s, f) => {
      f.apply(self, a.map(plain2));
      if (has(a[1]) || bytes.has(self.buffer)) bytes.write(self.buffer, self.byteOffset + index(a[0]), kind, !!u(a[2]), a[1]);
    });
    def(DV, "get" + kind, (self, a, s, f) => {
      const v = f.apply(self, a.map(plain2));
      return bytes.has(self.buffer) ? bytes.read(self.buffer, self.byteOffset + index(a[0]), kind, !!u(a[1]), v) : v;
    });
  }
  for (const C of [G.ArrayBuffer, G.SharedArrayBuffer]) def(C?.prototype, "slice", (self, a, s, f) => {
    const r = f.apply(self, a.map(plain2)), i2 = index(a[0]);
    bytes.copy(self, i2 < 0 ? Math.max(self.byteLength + i2, 0) : i2, r);
    return r;
  });
  if (typeof Atomics === "object") {
    const how = { add: "+", sub: "-", and: "&", or: "|", xor: "^" };
    def(Atomics, "load", (self, a, s, f) => {
      const v = f.apply(self, a.map(plain2)), n = at2(a[0], index(a[1]));
      return u(n) === v ? n : v;
    });
    def(Atomics, "store", (self, a, s, f) => {
      const v = f.apply(self, a.map(plain2));
      put(a[0], index(a[1]), a[2]);
      return has(a[2]) && a[2].v === v ? a[2] : v;
    });
    def(Atomics, "add sub and or xor exchange compareExchange", (self, a, s, f, k) => {
      const i2 = index(a[1]), old = at2(a[0], i2), v = f.apply(self, a.map(plain2));
      if (k === "compareExchange") {
        if (v === plain2(a[2])) put(a[0], i2, a[3]);
      } else put(a[0], i2, k === "exchange" ? a[2] : op2(how[k], old, a[2]));
      return u(old) === v ? old : v;
    });
  }
  def(G.TextEncoder?.prototype, "encode", (self, a, s, f) => {
    const r = f.apply(self, a.map(plain2)), n = a[0];
    if (!has(n) || typeof n.v !== "string" || r.length > 1e4) return r;
    let i2 = 0, k = 0;
    for (const c of n.v) {
      const x = c.codePointAt(0);
      if (x < 128) {
        const l = code2(n, i2, x);
        if (l) put(r, k, l);
      }
      i2 += c.length;
      k += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4;
    }
    return r;
  });
  def(G.TextDecoder?.prototype, "decode", (self, a, s, f) => {
    const r = f.apply(self, a.map(plain2)), o = a[0], view = ArrayBuffer.isView(o);
    if (self.encoding !== "utf-8" || !o || !bytes.has(view ? o.buffer : o) || o.byteLength > 1e4) return r;
    const from2 = new Uint8Array(view ? o.buffer : o, view ? o.byteOffset : 0, o.byteLength), out = [];
    let k = from2[0] === 239 && from2[1] === 187 && from2[2] === 191 && !self.ignoreBOM ? 3 : 0;
    for (const c of r) {
      const x = c.codePointAt(0), n = x < 128 && at2(from2, k);
      out.push(has(n) && n.v === x ? letter(n) : c);
      k += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4;
    }
    const all3 = out.some(has) && cat2(out);
    return all3 && all3.v === r ? all3 : r;
  });
}

// src/bigint.js
var FAR = 1e3;
var isBig = (x) => typeof x === "bigint";
var bigOps = () => ({ BigInt: (x) => BigInt(x), Number: (x) => Number(x), asIntN: (b, x) => BigInt.asIntN(b, x), asUintN: (b, x) => BigInt.asUintN(b, x) });
function bigOp(far, name, ...args) {
  let size2 = 1;
  for (const a of args) if (a instanceof N) size2 += a.size || 1;
  const v = OPS[name](...args.map(u));
  return size2 === 1 ? v : size2 > FAR ? far(v) : mk("op", v, { op: name, args: args.map((a) => a instanceof N ? a : K(a)), size: size2 });
}
var abs = (x) => x < 0n ? -x : x;
var attempt = (f) => {
  try {
    return f();
  } catch {
    return void 0;
  }
};
function root(t, n) {
  if (n < 1n || t < 0n && n % 2n === 0n) return null;
  let lo = 0n, hi = 1n;
  const a = abs(t);
  while (hi ** n < a) hi *= 2n;
  while (lo < hi) {
    const m = (lo + hi) / 2n;
    if (m ** n < a) lo = m + 1n;
    else hi = m;
  }
  return t < 0n ? -lo : lo;
}
var BACK = {
  "+": (t, i2, o) => t - o,
  "-": (t, i2, o) => i2 ? o - t : t + o,
  "*": (t, i2, o) => o && t % o === 0n ? t / o : null,
  "/": (t, i2, o, c) => i2 ? t && o / t : t * o + c % o,
  "%": (t, i2, o, c) => i2 ? null : c / o * o + t,
  "**": (t, i2, o, c) => i2 ? null : ((x) => x !== null && c < 0n && o % 2n === 0n ? -x : x)(root(t, o)),
  "<<": (t, i2, o) => i2 ? null : t >> o,
  ">>": (t, i2, o, c) => i2 ? null : (t << o) + (c - (c >> o << o)),
  "^": (t, i2, o) => t ^ o,
  "&": (t, i2, o, c) => (t & o) === t ? c & ~o | t : null,
  "|": (t, i2, o) => (t & o) === o ? t & ~o : null,
  neg: (t) => -t,
  "~": (t) => ~t,
  BigInt: (t) => t,
  Number: (t) => t,
  asIntN: (t, i2, o, c) => i2 ? t + c - BigInt.asIntN(o, c) : null,
  asUintN: (t, i2, o, c) => i2 ? t + c - BigInt.asUintN(o, c) : null
};
var as = (x, like2) => x === null || x === void 0 ? null : typeof x === typeof like2 ? x : isBig(like2) ? Number.isFinite(x) ? BigInt(Math.round(x)) : null : Math.abs(Number(x)) <= Number.MAX_SAFE_INTEGER ? Number(x) : null;
function undo(from2, leaf, p, target, INV2) {
  let n = from2, t = as(target, n.v);
  while (n !== leaf && !(n.t === "lit" && n.id === leaf.id)) {
    if (t === null || n.t !== "op" && n.t !== "fn") return null;
    const d = n.args.map((a2, i3) => p.isDep(a2) ? i3 : -1).filter((i3) => i3 >= 0);
    if (d.length !== 1) return null;
    const i2 = d[0], a = n.args[i2], o = n.args.length === 2 ? n.args[1 - i2].v : void 0;
    const back = n.t === "fn" ? (t2) => t2 : isBig(n.v) || isBig(a.v) ? BACK[n.op] : INV2[n.op];
    if (!back) return null;
    t = as(attempt(() => back(t, i2, o, a.v)), a.v);
    n = a;
  }
  return t;
}
function hunt(run2, x0, target, room2) {
  const at2 = (x) => {
    const v = room2() ? run2(as(x, x0)) : void 0;
    return typeof v === "bigint" || typeof v === "number" && v === v ? v < target ? -1 : v > target ? 1 : 0 : null;
  };
  const start = BigInt(x0), s0 = at2(start);
  if (!s0) return null;
  for (const dir of [1n, -1n]) {
    let near2 = start, d = 1n, s = at2(start + dir);
    if (s === s0) {
      const a = run2(as(start, x0)), b = run2(as(start + dir, x0));
      if (typeof a !== typeof b || (s0 < 0 ? b < a : b > a)) continue;
    }
    while (s === s0 && d < 1n << 1100n) {
      near2 = start + dir * d;
      d *= 2n;
      s = at2(start + dir * d);
    }
    if (s === null) continue;
    let far = start + dir * d;
    while (s && abs(far - near2) > 1n) {
      const m = (near2 + far) / 2n, h = at2(m);
      if (h === null) break;
      if (h === s0) near2 = m;
      else {
        far = m;
        s = h;
      }
    }
    if (s === 0) return as(far, x0);
  }
  return null;
}
function solveBig(from2, leaf, target, accept, p, INV2) {
  if (typeof leaf.v === "number" && !Number.isInteger(leaf.v)) return null;
  let work = 2e6;
  const room2 = () => (work -= p.size + 1) > 0;
  const ok = (x) => {
    if (x === null || x === leaf.v || typeof x === "number" && !Number.isInteger(x)) return false;
    const v = p.run(x);
    return v !== void 0 && accept(v);
  };
  for (const get of [() => undo(from2, leaf, p, target, INV2), () => hunt(p.run, leaf.v, target, room2)]) {
    const x = attempt(get) ?? null;
    if (ok(x)) return x;
  }
  return null;
}
function digits(text, base) {
  let v = 0n;
  const b = BigInt(base);
  for (const c of text) {
    const d = parseInt(c, 36);
    if (!(d < base)) return null;
    v = v * b + BigInt(d);
  }
  return v;
}
function readBig(f, typed) {
  const k = look(f), m = k.base !== 10 && typed.match(/^(-?)([\da-z]+)$/), t = !m && k.base === 10 && split(typed, k);
  if (!m && (!t || t.exp !== null || /[1-9]/.test(t.part))) return null;
  const v = m ? digits(m[2], k.base) : digits((k.group ? t.whole.split(k.group).join("") : t.whole) || "0", 10);
  if (v !== null) for (const x of [v, -v]) {
    const shown3 = attempt(() => f(x));
    if (shown3 === typed || shown3 !== void 0 && !m && alike(f, typed, shown3)) return { v: x, shown: shown3 };
  }
  return null;
}
var typedBig = (x) => isBig(x) ? x : typeof x === "number" ? Number.isInteger(x) ? BigInt(x) : null : readBig(String, String(x).trim().replace(/(\d)n$/, "$1"))?.v ?? null;
function writeBig(x, raw) {
  const hex = raw.match(/^-?0([xob])/i), r = hex ? { x: 16, o: 8, b: 2 }[hex[1].toLowerCase()] : 10;
  let s = abs(x).toString(r);
  if (/[A-F]/.test(raw)) s = s.toUpperCase();
  if (raw.includes("_")) s = s.replace(hex ? /\B(?=(\w{4})+$)/g : /\B(?=(\d{3})+$)/g, "_");
  return (x < 0n ? "-" : "") + (hex ? hex[0].replace("-", "") : "") + s + "n";
}

// src/formats.js
var attempt2 = (f) => {
  try {
    return f();
  } catch {
    return void 0;
  }
};
var plainSigns = (s) => String(s).replace(/[\u200e\u200f\u061c]/g, "").replace(/[\s\u00a0\u202f]/g, " ").replace(/[\u2212\u2010\u2011]/g, "-").replace(/\uffe5/g, "\xA5").replace(/\u2019/g, "'");
var quote = (c) => c.replace(/[\\\]^-]/g, "\\$&");
var known = /* @__PURE__ */ new WeakMap();
function look(f) {
  let k = known.get(f);
  if (k) return k;
  const show2 = (x) => plainSigns(attempt2(() => f(x)) ?? "");
  k = { base: 10, zero: 48, dec: null, group: null };
  known.set(f, k);
  if (show2(10) !== "10") {
    for (let r = 2; r <= 36; r++) if (show2(r) === "10" && show2(r * r + 1) === "101") {
      k.base = r;
      return k;
    }
  }
  const one = show2(1);
  if (!/\d/.test(one)) {
    const d = one.match(/\p{Nd}/gu);
    if (d) k.zero = Math.max(...d.map((c) => c.codePointAt(0))) - 1;
  }
  const between = (x) => (latin(show2(x), k).match(/\d[^\d\p{L}]+(?=\d)/gu) || []).map((s) => s.slice(1)).filter((s) => s.length === 1);
  k.power = latin(one, k).match(/^\D*1(?:[^\d\p{L}]0+)?(\D*[\p{L}\p{S}](?:10\^?)?)0\D*$/u)?.[1];
  const js = /^1(\.0+)?e\+21$/.test(show2(1e21));
  k.dec = js ? "." : between(1.2345)[0] ?? null;
  k.group = js ? "," : [...between(1234567), ...between(12345)].find((c) => c !== k.dec) ?? { ".": ",", ",": "." }[k.dec] ?? null;
  if (k.group) k.dec ??= { ",": ".", ".": ",", " ": "," }[k.group] ?? ".";
  return k;
}
var latin = (s, k) => k.zero === 48 ? s : [...s].map((c) => {
  const d = c.codePointAt(0) - k.zero;
  return d >= 0 && d < 10 ? String(d) : /\d/.test(c) ? "\uFFFD" : c;
}).join("");
function split(text, k) {
  const g = k.group ? quote(k.group) : "", d = k.dec ? quote(k.dec) : "";
  k.shape ??= new RegExp(`^(\\D*?)(${d ? `(?:[${d}])?` : ""}\\d(?:[\\d${g}${d}]*\\d)?)(?:(?:[eE]${k.power ? "|" + k.power.replace(/[^\p{L}\d]/gu, "\\$&") : ""})([-+]?\\d+))?(\\D*)$`);
  const m = latin(plainSigns(text), k).match(k.shape);
  if (!m) return null;
  const [whole2, part = "", more] = k.dec ? m[2].split(k.dec) : [m[2]];
  if (more !== void 0 || /\D/.test(part)) return null;
  return { before: m[1], whole: whole2, part, exp: m[3] === void 0 ? null : +m[3], after: m[4] };
}
var three = /^[1-9]\d{0,2}(\D\d{3})+$/;
function agree(t, p, k, drop) {
  const digits4 = (s) => k.group ? s.split(k.group).join("") : s;
  const sides = (a, b) => a === b || a === b.replace(/ /g, "") || drop && a === b.replace(/[^-+()]/g, "");
  return t.exp === p.exp && t.part.replace(/0+$/, "") === p.part.replace(/0+$/, "") && sides(t.before, p.before) && sides(t.after, p.after) && (t.whole === p.whole || t.whole === "" && p.whole === "0" || digits4(t.whole) === digits4(p.whole) && (digits4(t.whole) === t.whole || digits4(p.whole) === p.whole && three.test(t.whole)));
}
function alike(f, typed, shown3) {
  if (typed === shown3) return true;
  const k = look(f), t = k.base === 10 && split(typed, k), p = t && split(shown3, k);
  return !!p && agree(t, p, k, true);
}
function inBase(text, r) {
  const m = text.match(/^(-?)([0-9a-z]+)(?:\.([0-9a-z]+))?$/);
  if (!m) return NaN;
  const digit = (c) => {
    const d = parseInt(c, 36);
    return d < r ? d : NaN;
  };
  let v = 0, low = 0;
  for (const c of m[2]) v = v * r + digit(c);
  for (const c of [...m[3] || ""].reverse()) low = (low + digit(c)) / r;
  return (m[1] ? -1 : 1) * (v + low);
}
var SCALES = [0, -2, 3, 6, 9, 12, 15, 4, 8, 5, 7, 10, 11, 13, 14];
function readBack(f, typed) {
  const k = look(f), show2 = (v) => attempt2(() => f(v));
  if (k.base !== 10) {
    const v = inBase(typed, k.base);
    return Number.isFinite(v) && show2(v) === typed ? { v, shown: typed } : null;
  }
  const t = split(typed, k);
  if (!t) return null;
  const digits4 = (k.group ? t.whole.split(k.group).join("") : t.whole) || "0";
  let near2 = null;
  for (const e of SCALES) for (const sign of ["", "-"]) {
    const v = Number(`${sign}${digits4}.${t.part || 0}e${(t.exp || 0) + e}`), shown3 = Number.isFinite(v) ? show2(v) : void 0;
    if (shown3 === typed) return { v, shown: shown3 };
    if (near2 || shown3 === void 0) continue;
    const p = split(shown3, k);
    if (p && agree(t, p, k, e <= 0)) near2 = { v, shown: shown3 };
  }
  return near2;
}
var typedNumber = (text) => readBack(String, String(text).trim())?.v ?? exactly(text);
var exactly = (text) => {
  const t = String(text).trim().replace(/^\u2212/, "-"), v = Number(t);
  return /^-?\d+\.\d+(e[-+]?\d+)?$/i.test(t) && Number.isFinite(v) && t.replace(/e.*$/i, "").replace(/^-?0*\.?0*|\./g, "").length >= 17 ? v : NaN;
};
function unread(text, whole2) {
  const t = plainSigns(text).trim(), v = Number(t.replace(/[,_ ](?=\d{3})/g, ""));
  if (Math.abs(v) === Infinity && /\d/.test(t)) return `\u201C${t}\u201D is larger than the largest number JavaScript can hold, which is about 1.8e+308.`;
  if (v === 0 && /[1-9]/.test(t.replace(/e.*$/i, ""))) return `\u201C${t}\u201D is closer to 0 than any number JavaScript can hold.`;
  return /^\D{0,3}\d/.test(t) ? `This output is a ${whole2 ? "whole " : ""}number, and Backwrite can't read \u201C${t.slice(0, 60)}\u201D as one.` : `This output is a ${whole2 ? "whole " : ""}number, so it needs a ${whole2 ? "whole " : ""}number.`;
}
function numberGoal(n, text) {
  const goal = (r2, fair) => ({ num: n.num, target: r2.v, accept: (x) => x !== void 0 && attempt2(() => n.f(x)) === r2.shown, ...!fair && { fair } });
  const read3 = isBig(n.num.v) ? readBig : readBack, r = read3(n.f, text);
  if (r) return goal(r, true);
  const bare2 = text.replace(/^( +|0+)(?=[\da-z])/, "").replace(/ +$/, ""), loose2 = three.test(bare2.split(/[.,](?=\d{1,2}$)/)[0]) ? bare2.replace(/[ '_](?=\d{3})/g, "") : bare2;
  const s = loose2 !== text && read3(n.f, loose2);
  return s ? goal(s, false) : null;
}
function regrouped(parts, shown3, text, d) {
  let at2 = 0;
  const starts = parts.map((p) => {
    const x = at2;
    at2 += p.v.length;
    return x;
  });
  for (let i2 = 0; i2 < parts.length; i2++) {
    const src = parts[i2].t === "sub" && parts[i2].s === 0 && parts[i2].src;
    if (!src || src.t !== "fmt") continue;
    const signs2 = /* @__PURE__ */ new Map();
    let end = parts[i2].e, last2 = i2, put = "", ok = true;
    for (let j = i2 + 1; j < parts.length && end < src.v.length; j++) {
      const p = parts[j];
      if (p.t !== "sub" || p.src !== src || p.s < end) {
        put += p.v;
        continue;
      }
      const gone = src.v.slice(end, p.s);
      if (!put || /\d/.test(put) || signs2.has(put) && signs2.get(put) !== gone) {
        ok = false;
        break;
      }
      signs2.set(put, gone);
      put = "";
      end = p.e;
      last2 = j;
    }
    const from2 = starts[i2], to = starts[last2] + parts[last2].v.length;
    if (!ok || !signs2.size || end !== src.v.length || d.s < from2 || d.e > to) continue;
    let typed = text.slice(from2, text.length - (shown3.length - to)).replace(/(\d)([., '_])(?=\d{3}(?!\d))/g, (m, a, c) => signs2.has(c) ? m : a);
    typed = typed.split(/(\d+)/).map((s) => signs2.get(s) ?? s).join("");
    const r = (isBig(src.num.v) ? readBig : readBack)(src.f, typed);
    if (r) return [{ num: src.num, target: r.v, accept: (x) => x !== void 0 && attempt2(() => src.f(x)) === r.shown, fair: false }];
  }
  return [];
}
function respell2(text, x, read3, plain2 = String(x)) {
  if (read3.spell) return read3.spell(x, text);
  const good = (s2) => attempt2(() => read3(s2)) === x;
  const decimal = text.replace(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i, () => plain2);
  if (good(decimal) || !isBig(x) && !Number.isInteger(x)) return decimal;
  const mark2 = text.match(/^\s*[-+]?0([xob])/i), r = mark2 ? { x: 16, o: 8, b: 2 }[mark2[1].toLowerCase()] : attempt2(() => read3("10"));
  if (!(r >= 2 && r <= 36) || r === 10) return decimal;
  const digits4 = r > 10 ? "[0-9a-z]+" : "[0-9]+";
  const s = text.replace(new RegExp(`^(\\s*)[-+]?(0[xob])?(${digits4})`, "i"), (m, a, b = "", c) => {
    const w = (x < 0 ? -x : x).toString(r).padStart(c.length, "0");
    return a + (x < 0 ? "-" : "") + b + (/[A-Z]/.test(c) ? w.toUpperCase() : w);
  });
  return good(s) ? s : decimal;
}

// src/intl.js
var attempt3 = (f) => {
  try {
    return f();
  } catch {
    return void 0;
  }
};
var AZ = [..."abcdefghijklmnopqrstuvwxyz"];
var two = AZ.flatMap((a) => AZ.map((b) => a + b));
var listed = (k) => attempt3(() => Intl.supportedValuesOf(k)) || [];
var SCRIPTS = "Arab Armn Beng Cyrl Deva Ethi Geor Grek Gujr Guru Hang Hani Hans Hant Hebr Hira Jpan Kana Khmr Knda Kore Laoo Latn Mlym Mong Mymr Orya Sinh Taml Telu Thaa Thai Tibt".split(" ");
var CODES = { region: () => two.map((c) => c.toUpperCase()), language: () => two, currency: () => listed("currency"), calendar: () => listed("calendar"), script: () => SCRIPTS };
var codesFor = (text, names4) => (CODES[names4.resolvedOptions().type]?.() || []).filter((c) => names4.of(c) === text).slice(0, 3);
var real = (p) => p.type !== "literal";
var partOf = (now2, i2, was) => now2?.length === was.length && now2.every((p, j) => p.type === was[j].type && (j === i2 || !real(p) || p.value === was[j].value)) ? now2[i2].value : void 0;
var numberWith = (format, parts, i2, text) => readBack((x) => format.format(x), parts.map((p, j) => j === i2 ? text : p.value).join(""))?.v;

// src/evaluate.js
var read = (src) => {
  try {
    return parse3(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true }).body;
  } catch {
    return [];
  }
};
var known2 = /* @__PURE__ */ new Map();
function sum(src, inside5) {
  const key = inside5 + src;
  let e = known2.get(key);
  if (e === void 0) {
    const body = src.length > 5e3 ? [] : read(src).filter((s) => !(inside5 && s.directive) && s.type !== "EmptyStatement");
    e = body.length !== 1 ? null : inside5 ? body[0].type === "ReturnStatement" && body[0].argument : body[0].type === "ExpressionStatement" && body[0].expression;
    if (known2.size > 500) known2.clear();
    known2.set(key, e ||= null);
  }
  return e;
}
function createSums(c) {
  const made2 = /* @__PURE__ */ new WeakMap();
  function again2(v, text, names4, inside5) {
    if (typeof v !== "number" && typeof v !== "string" || RegExp.prototype.exec !== exec) return v;
    const e = sum(u(text), inside5);
    if (!e) return v;
    const go = (n) => {
      switch (n.type) {
        case "Literal": {
          if (typeof n.value === "number") {
            const r = text instanceof N ? parseNode(slice(text, n.start, n.end), Number) : n.value;
            return Object.is(u(r), n.value) ? r : K(n.value);
          }
          if (typeof n.value === "string") return text instanceof N && n.raw.slice(1, -1) === n.value ? slice(text, n.start + 1, n.end - 1) : n.value;
          if (typeof n.value === "boolean") return n.value;
          break;
        }
        case "Identifier":
          if (names4.has(n.name)) {
            const x = names4.get(n.name);
            if (x === null || !/^(object|function)$/.test(typeof u(x))) return x;
          }
          break;
        case "UnaryExpression":
          if (/^[-+~]$/.test(n.operator)) return c.rt.U(n.operator, go(n.argument));
          if (n.operator === "!") return !u(go(n.argument));
          break;
        case "BinaryExpression":
          if (!/^in/.test(n.operator)) return c.rt.B(n.operator, go(n.left), go(n.right));
          break;
        case "LogicalExpression": {
          const l = go(n.left), x = u(l);
          return (n.operator === "&&" ? x : n.operator === "||" ? !x : x == null) ? go(n.right) : l;
        }
        case "ConditionalExpression":
          return u(go(n.test)) ? go(n.consequent) : go(n.alternate);
        case "MemberExpression":
          if (ofMath(n) && typeof Math[n.property.name] === "number") return Math[n.property.name];
          break;
        case "CallExpression":
          if (ofMath(n.callee) && (OPS[n.callee.property.name] || n.callee.property.name === "pow")) return c.rt.callm(Math, n.callee.property.name, n.arguments.map(go));
          break;
      }
      throw 0;
    };
    const ofMath = (n) => n.type === "MemberExpression" && !n.computed && n.object.type === "Identifier" && n.object.name === "Math" && !names4.has("Math");
    try {
      const r = go(e);
      return r instanceof N && Object.is(r.v, v) ? r : v;
    } catch {
      return v;
    }
  }
  return {
    evaluated: (v, text) => again2(v, text, /* @__PURE__ */ new Map(), false),
    /** `f` was made from these texts: the names of its arguments, and what it does. */
    keep(f, a) {
      if (a.every((x) => typeof u(x) === "string")) made2.set(f, { names: a.slice(0, -1).map(u).join(",").split(",").map((s) => s.trim()), text: a.length ? a[a.length - 1] : "" });
      return f;
    },
    made: (f) => made2.has(f),
    called(f, v, a) {
      const m = made2.get(f);
      return again2(v, m.text, new Map(m.names.map((k, i2) => [k, a[i2]])), true);
    }
  };
}

// src/dates.js
var D = Date;
var P = D.prototype;
var YEAR = [-271821, 275760];
var M = [0, 11];
var DAY = [1, 31];
var H = [0, 23];
var MIN = [0, 59];
var MS = [0, 999];
var names = (re) => Object.getOwnPropertyNames(P).filter((k) => re.test(k) && typeof P[k] === "function");
var SLOTS = { local: [YEAR, M, DAY, H, MIN, MIN, MS], UTC: [YEAR, M, DAY, H, MIN, MIN, MS] };
for (const z of ["", "UTC"]) Object.assign(SLOTS, { [`set${z}FullYear`]: [, YEAR, M, DAY], [`set${z}Month`]: [, M, DAY], [`set${z}Date`]: [, DAY], [`set${z}Hours`]: [, H, MIN, MIN, MS], [`set${z}Minutes`]: [, MIN, MIN, MS], [`set${z}Seconds`]: [, MIN, MS], [`set${z}Milliseconds`]: [, MS] });
function dateOps() {
  const ops = { "Date.at": (x) => +new D(x), "Date.parse": D.parse, "Date.local": (...a) => +new D(...a), "Date.UTC": D.UTC };
  for (const k of names(/^set(?!Time$)/)) {
    const f = P[k];
    ops["Date." + k] = (t, ...a) => f.apply(new D(t), a);
  }
  return ops;
}
var isDateOp = (n) => n.t === "op" && n.op.startsWith("Date.");
function misplaced(n, isLeaf, x) {
  const slots = isDateOp(n) && SLOTS[n.op.slice(5)];
  return !!slots && n.args.some((a, i2) => {
    const r = slots[i2], less = a.t === "op" && a.op === "-" && a.args[1].v === 1 && isLeaf(a.args[0]) ? 1 : 0;
    return r && (less || isLeaf(a)) && a.v >= r[0] && a.v <= r[1] && !(Number.isInteger(x) && x - less >= r[0] && x - less <= r[1]);
  });
}
function trackDates({ N: N2, mk: mk2, op: op2, u: u2, deep: deep2, numeric, prim: plainly3, def, special, invoke, clock }) {
  const isNow = (t) => typeof t === "number" && t >= clock() - 6e4 && t <= clock();
  let any = false;
  const times = /* @__PURE__ */ new WeakMap(), time = P.getTime;
  const isDate = (x) => {
    try {
      time.call(x);
      return true;
    } catch {
      return false;
    }
  };
  const now2 = (v, from2) => mk2(from2?.o ? "origin" : "k", v, { now: true, ...from2?.o && { o: from2.o } });
  function current2(root3) {
    if (!(root3 instanceof N2)) return isNow(root3) ? now2(root3) : null;
    const stack = [root3], seen = [];
    while (stack.length) {
      const n = stack.pop();
      if (n.past) continue;
      if (n.now || n.o?.now || n.t === "k" && !n.d && isNow(n.v)) {
        for (const x of seen) x.past = false;
        return n;
      }
      if (seen.push(n) === 1) n.past = true;
      else if (seen.length > 40) {
        if (seen.length === 41) seen.forEach((x) => {
          x.past = true;
        });
        else n.past = true;
      }
      const l = n.args || n.parts;
      if (l) for (const x of l) stack.push(x);
      else {
        const x = n.num || n.str || n.src;
        if (x) stack.push(x);
      }
    }
    return null;
  }
  const timeOf = (d) => {
    const n = times.get(d);
    return n && Object.is(n.v, time.call(d)) ? n : void 0;
  };
  function keep(d, n, from2, set) {
    any = true;
    const c = from2.map(current2).find(Boolean);
    if (c) {
      const moved = set || c.moved || !from2.includes(c);
      n = now2(time.call(d), c);
      if (moved) n.moved = true;
    }
    if (n instanceof N2 && Object.is(n.v, time.call(d))) times.set(d, n);
    else times.delete(d);
    return d;
  }
  function read3(n, f, r) {
    if (!n || typeof r !== "number" && typeof r !== "string") return r;
    const g = (t) => {
      try {
        return f(t);
      } catch {
        return void 0;
      }
    };
    return Object.is(g(n.v), r) ? mk2("when", r, { src: n, f: g }) : r;
  }
  def(P, "getTime valueOf", (self, a, s, f) => {
    const r = f.call(self);
    return timeOf(self) ?? r;
  });
  def(P, names(/^(get(?!Time$)|to)/).join(" "), (self, a, s, f, k) => {
    const p = a.map((x) => deep2(x)), r = f.apply(self, p), n = isDate(self) ? read3(timeOf(self), (t) => f.apply(new D(t), p), r) : r;
    if (n instanceof N2 && k === "getTimezoneOffset") n.zone = true;
    return n;
  });
  const prim = P[Symbol.toPrimitive];
  special.set(prim, (self, a) => {
    const hint = u2(a[0]);
    if (self === null || typeof self !== "object" || !/^(default|string|number)$/.test(hint)) return prim.call(self, hint);
    for (const k of hint === "number" ? ["valueOf", "toString"] : ["toString", "valueOf"]) if (typeof self[k] === "function") {
      const r = invoke(self[k], self, []);
      if (r instanceof N2 || r === null || typeof r !== "object" && typeof r !== "function") return r;
    }
    throw new TypeError("Cannot convert object to primitive value");
  });
  def(P, names(/^set/).join(" "), (self, a, s, f, k) => {
    if (!isDate(self)) return f.apply(self, a.map((x) => deep2(x)));
    const was = timeOf(self), v = time.call(self), p = a.map(numeric), r = f.apply(self, p.map(u2));
    keep(self, k === "setTime" ? op2("Date.at", p[0]) : op2("Date." + k, was ?? v, ...p), k === "setTime" ? p : [was, ...p], k !== "setTime");
    return timeOf(self) ?? r;
  });
  def(D, "parse", (self, a, s, f) => a[0] instanceof N2 && typeof a[0].v === "string" ? op2("Date.parse", a[0]) : f.apply(self, a.map((x) => deep2(x))));
  def(D, "UTC", (self, a, s, f) => {
    const p = a.slice(0, 7).map(numeric);
    return p.some((x) => x instanceof N2) ? op2("Date.UTC", ...p) : f(...p);
  });
  const reads2 = (n, deep3 = 0) => n instanceof N2 && (n.t === "when" || deep3 < 6 && n.t === "op" && !isDateOp(n) && n.args.some((a) => reads2(a, deep3 + 1)));
  return {
    timeOf,
    reads: reads2,
    any: () => any,
    /** A date made by a class of the program's own, from what it gave to super(...). */
    built(x, a) {
      if (isDate(x) && !times.has(x)) {
        const n = a.length ? timeOf(this.make(a)) : now2(time.call(x));
        if (n && Object.is(n.v, time.call(x))) {
          any = true;
          times.set(x, n);
        }
      }
      return x;
    },
    make(a) {
      if (!a.length) return ((t) => keep(new D(t), now2(t), []))(clock());
      if (a.length > 1) {
        const p = a.slice(0, 7).map(numeric);
        return keep(new D(...p.map(u2)), op2("Date.local", ...p), p);
      }
      if (isDate(a[0])) {
        const n = timeOf(a[0]), d2 = new D(time.call(a[0]));
        return n ? keep(d2, n, [n]) : d2;
      }
      const x = plainly3(a[0]), v = u2(x), d = new D(v);
      return typeof v === "string" || typeof v === "number" ? keep(d, op2(typeof v === "string" ? "Date.parse" : "Date.at", x), [x]) : d;
    },
    /** What an Intl.DateTimeFormat makes of a date. */
    format(v, k, a) {
      const x = a[0], n = x === void 0 ? now2(clock()) : x instanceof N2 ? x : typeof x === "object" && x !== null && isDate(x) ? timeOf(x) : void 0;
      const plain2 = x === void 0 ? clock() : u2(x), r = v[k](plain2);
      if (!n || typeof n.v !== "number") return r;
      return k === "format" ? read3(n, (t) => v.format(t), r) : r.map((p, i2) => ({ ...p, value: read3(n, (t) => v.formatToParts(t)[i2]?.value, p.value) }));
    },
    /** names[d.getDay()]: which word is shown depends on the date, so keep both. */
    pick(list2, k, x) {
      if (!any) return x;
      const v = u2(x);
      return typeof v === "string" && Array.isArray(list2) && list2.length < 400 && reads2(k) ? mk2("pick", v, { args: [k, x instanceof N2 ? x : mk2("k", x)], list: list2.map(u2) }) : x;
    }
  };
}

// src/whole.js
var MAX = 24;
var KEEP = 2;
var WORD = /[\p{L}\p{N}]/u;
var NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\xA0" };
var ENTITY = /&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi;
var unhtml = (s) => s.replace(ENTITY, (m, d, x, n) => {
  const c = d ? +d : x ? parseInt(x, 16) : 0;
  return n ? NAMED[n] ?? m : c && c < 1114112 ? String.fromCodePoint(c) : m;
});
var attempt4 = (f) => {
  try {
    return f();
  } catch {
    return void 0;
  }
};
var note = (n, whole2) => {
  n.whole = whole2;
  n.holds = true;
  return n;
};
function cutOf(n, s, r) {
  r.holds = true;
  r.cut = n.cut ? [n.cut[0], n.cut[1] + s] : [n, s];
  return r;
}
var unpadded = (o, f, side) => note(mk("cat", o.v, { parts: [o] }), { src: o, f, side });
function rejoined(joined3, items, sep) {
  if (typeof sep !== "string" || !sep || items.length < 2) return joined3;
  const a = items[0], hits = [];
  let gap;
  for (const [i2, x] of items.entries()) {
    if (x?.t !== "sub" || x.src !== a.src) return joined3;
    if (!i2) continue;
    const from2 = items[i2 - 1].e, g = x.src.v.slice(from2, x.s);
    if (x.s < from2 || i2 > 1 && g !== gap) return joined3;
    gap = g;
    hits.push([from2, g.length, sep]);
  }
  if (a.s !== 0 || items[items.length - 1].e !== a.src.v.length) return joined3;
  return note(joined3, { src: a.src, hits, f: (x) => (gap ? x.split(gap) : Array.from(x)).join(sep) });
}
function shownText(raw, shown3, decode) {
  if (!raw.v.includes("&")) return null;
  const re = /&(?:#x?[\da-f]+|[a-z][a-z\d]*);?/gi, parts = [], hits = [];
  let at2 = 0, m;
  while (m = re.exec(raw.v)) {
    const c = decode(m[0]);
    if (c === m[0]) continue;
    parts.push(slice(raw, at2, m.index));
    at2 = re.lastIndex;
    parts.push(mk("map", c, { src: slice(raw, m.index, at2), f: decode, back: (n, t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;") }));
    hits.push([m.index, m[0].length, c]);
  }
  parts.push(slice(raw, at2, raw.v.length));
  const v = parts.map((p) => p.v).join("");
  return v === shown3 ? note(mk("cat", v, { parts }), { src: raw, hits, f: (s) => s.replace(re, decode), undo: [["&", "&amp;"], ["<", "&lt;"]] }) : null;
}
function unpad(f, side, text, padding) {
  const start = side === "padStart", out = [], n = Math.min(text.length, 500), cut2 = (k) => start ? text.slice(k) : text.slice(0, text.length - k);
  const ok = (x) => attempt4(() => f(x)) === text;
  if (padding && padding <= n && WORD.test(start ? text[0] : text[text.length - 1]) && ok(cut2(padding)) && cut2(padding)) out.push(cut2(padding));
  for (let k = n; k >= 0 && out.length < KEEP; k--) {
    const x = cut2(k);
    if (x && ok(x) && !out.includes(x)) {
      out.push(x);
      break;
    }
  }
  return out.length || !ok("") ? out : [""];
}
function rules({ hits, f, undo: undo2 }) {
  const out = new Map(undo2), add = (made2, was) => {
    if (made2 && made2 !== was && !out.has(made2)) out.set(made2, was);
  };
  const seen = [...new Map(hits.slice(0, 500).map((h) => [h.was + "\0" + h.made, h])).values()].sort((a, b) => (b.was === " ") - (a.was === " ") || a.was.length - b.was.length);
  for (const { was, made: made2 } of seen) {
    if (coded(was, made2) || !letters(was) && !letters(made2)) {
      add(made2, was);
      continue;
    }
    const d = diff(was, made2);
    if (d.s === d.e && !WORD.test(d.mid)) add(d.mid, "");
    const mark2 = made2.slice(0, -1);
    if (/^[A-Z]$/.test(was) && mark2 && !WORD.test(mark2) && made2 === mark2 + was.toLowerCase()) for (let c = 97; c < 123; c++) add(mark2 + String.fromCharCode(c), String.fromCharCode(c - 32));
  }
  if (f) for (const c of " _-.,;:/\\|'\"&<>()[]{}+*=!?#%@~^$`\n	") add(attempt4(() => f(c)), c);
  else for (const k of ["amp", "lt", "gt", "quot", "apos"]) add(`&${k};`, NAMED[k]);
  if (!f) {
    add("&#39;", "'");
    add("&#039;", "'");
  }
  return [...out].sort((a, b) => b[0].length - a[0].length);
}
var coded = (was, made2) => was !== made2 && (unhtml(made2) === was || unhtml(was) === made2);
var plain = (was, made2) => coded(was, made2) || letters(was) === letters(made2);
var letters = (s) => s.replace(/<\/?[a-z][^>]*>/gi, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
function mids(text, w) {
  const spots2 = [], undo2 = rules(w);
  for (let i2 = 0; i2 < text.length; ) {
    const r = undo2.find((r2) => text.startsWith(r2[0], i2));
    if (r) {
      spots2.push([i2, ...r]);
      i2 += r[0].length;
    } else i2++;
  }
  const build = (use) => {
    let s = "", at2 = 0;
    spots2.forEach(([i2, made2, was], k) => {
      if (use(k, made2)) {
        s += text.slice(at2, i2) + was;
        at2 = i2 + made2.length;
      }
    });
    return s + text.slice(at2);
  };
  const out = /* @__PURE__ */ new Set([build(() => true), text]);
  for (const kind of new Set(spots2.map((s) => s[1]))) out.add(build((k, made2) => made2 === kind));
  if (spots2.length <= 4) for (let bits3 = 1; bits3 < 1 << spots2.length; bits3++) out.add(build((k) => bits3 >> k & 1));
  return [...out].slice(0, MAX);
}
function respelled(hits, v, text) {
  const made2 = hits[0]?.made, size2 = made2 === void 0 ? NaN : made2.length + (text.length - v.length) / hits.length;
  if (!Number.isInteger(size2) || size2 < 0 || hits.some((h) => h.made !== made2 || coded(h.was, made2))) return false;
  const now2 = text.slice(hits[0].s, hits[0].s + size2);
  let s = "", at2 = 0;
  if (letters(made2) !== letters(now2)) return false;
  for (const h of hits) {
    s += v.slice(at2, h.s) + now2;
    at2 = h.e;
  }
  return s + v.slice(at2) === text;
}
function inputs(w, v, text) {
  if (w.side) return { list: unpad(w.f, w.side, text, 0), first: true };
  let moved = 0;
  const hits = w.hits.map(([i2, len, made2]) => {
    const s2 = i2 + moved;
    moved += made2.length - len;
    return { i: i2, end: i2 + len, was: w.src.v.slice(i2, i2 + len), made: made2, s: s2, e: s2 + made2.length };
  });
  const d = diff(v, text);
  let { s, e } = d;
  const hit = hits.filter((h) => h.s < e && h.e > s);
  if (hit.some((h) => !plain(h.was, h.made))) return { list: [] };
  if (hit.length) {
    s = Math.min(s, hit[0].s);
    e = Math.max(e, hit[hit.length - 1].e);
  }
  const back = (p, end) => {
    let q = p;
    for (const h of hits) {
      if (h.s > p || h.s === p && (end || h.e > p)) break;
      q = h.end + p - h.e;
    }
    return q;
  };
  const src = w.src.v, a = back(s), b = Math.max(back(e, true), a), mid = text.slice(s, text.length - (v.length - e)), list2 = [];
  const baked = hit.some((h) => letters(h.made) && !coded(h.was, h.made));
  for (const m of mids(mid, { ...w, hits })) {
    if (baked && m === mid) continue;
    const x = src.slice(0, a) + m + src.slice(b);
    if (x !== src && !list2.includes(x) && (!w.f || attempt4(() => w.f(x)) === text) && list2.push(x) === KEEP) break;
  }
  return { list: list2, first: !respelled(hits, v, text) };
}
function around(root3, d) {
  const out = [], stack = [{ n: root3, at: 0, from: 0, to: root3.v.length }];
  while (stack.length) {
    const { n, at: at2, from: from2, to } = stack.pop(), a = Math.max(from2, at2), b = Math.min(to, at2 + n.v.length);
    if (!n.holds || a > d.s || b < d.e) continue;
    if (n.cut) {
      stack.push({ n: n.cut[0], at: at2 - n.cut[1], from: a, to: b });
      continue;
    }
    if (n.whole) out.push({ w: n.whole, v: n.v, at: at2, a, b });
    let x = at2;
    for (const p of n.parts) {
      if (p.holds) stack.push({ n: p, at: x, from: a, to: b });
      x += p.v.length;
    }
  }
  return out.reverse();
}
var nested = 0;
function wholes(root3, text, goals) {
  const before2 = [], after = [], d = diff(root3.v, text);
  if (nested > 5) return [before2, after];
  nested++;
  try {
    for (const { w, v, at: at2, a, b } of around(root3, d).slice(0, 6)) {
      const { list: list2, first } = inputs(w, v, v.slice(0, a - at2) + text.slice(a, text.length - (root3.v.length - b)) + v.slice(b - at2));
      for (const x of nested > 2 ? list2.slice(0, 1) : list2) (first ? before2 : after).push(...goals(w.src, x));
    }
  } finally {
    nested--;
  }
  return [before2, after];
}
function uncut(parts, whole2, text) {
  const d = diff(whole2, text);
  let at2 = 0;
  for (const [i2, p] of parts.entries()) {
    const a = at2, mark2 = parts[i2 + 1];
    at2 += p.v.length;
    if (p.t !== "sub" || p.s !== 0 || p.e >= p.src.v.length || p.src.t !== "lit" || !mark2 || !/^\s*(…|\.{2,})$/.test(mark2.v)) continue;
    const end = at2 + mark2.v.length, now2 = text.slice(a, text.length - (whole2.length - end));
    if (a > d.s || end < d.e || !now2 || now2.endsWith(mark2.v)) continue;
    const more = now2.startsWith(p.v) ? now2.slice(p.v.length) : "x";
    if (more && WORD.test(more)) return now2 === p.src.v ? [] : [{ lit: p.src, text: now2 }];
  }
}
var once = (goals) => goals.filter((g, i2) => !g.lit || g.key || goals.findIndex((h) => !h.key && h.lit?.id === g.lit.id && h.text === g.text) === i2);

// src/tally.js
var FN = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/;
var size = (n) => n.type === "UnaryExpression" && n.operator === "-" ? size(n.argument) : n.type === "Literal" && /^(number|bigint)$/.test(typeof n.value) ? Number(n.value) : NaN;
var member = (n) => n.type === "MemberExpression";
var calls2 = (n, name) => n.type === "CallExpression" && member(n.callee) && !n.callee.computed && name.test(n.callee.property.name);
var EACH = /^(map|flatMap|from|fromAsync|forEach|filter|sort|toSorted|some|every|find\w*|then|replace(All)?)$/;
function scanTallies(ast, src, children3, once2 = /* @__PURE__ */ new Set()) {
  const found = /* @__PURE__ */ new Map(), stepped = /* @__PURE__ */ new Set(), text = (n) => src.slice(n.start, n.end), path = [];
  const within5 = (n, f) => f(n) || children3(n).some((c) => within5(c, f)), has = (n, t) => some(n, (x) => (x.type === "Identifier" || member(x)) && text(x) === t), got = (n, set) => some(n, (x) => calls2(x, /^get$/) && text(x.callee.object) === text(set.callee.object));
  const put = (n, sort, at2, more) => {
    if (!found.has(n)) found.set(n, { sort: sort === "step" && once2.has(at2) ? "once" : sort, start: at2.start, end: at2.end, ...more });
  };
  const made2 = /* @__PURE__ */ new Map(), kept = [];
  within5(ast, (n) => {
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) made2.set(n.id.name, made2.has(n.id.name) ? null : n.init);
    if (n.type === "AssignmentExpression" && n.operator === "=" && n.right.type === "Identifier") kept.push([n.right.name, (old) => has(old, text(n.left)), text(n.left)]);
    if (calls2(n, /^set$/) && n.arguments[1]?.type === "Identifier") kept.push([n.arguments[1].name, (old) => got(old, n), text(n.callee)]);
  });
  const some = (n, f) => within5(n, f) || within5(n, (x) => x.type === "Identifier" && made2.get(x.name) && within5(made2.get(x.name), f));
  function owner2(old) {
    for (let i2 = path.length - 1; i2 >= 0; i2--) {
      const p = path[i2], up = path[i2 - 1];
      if (p.type === "AssignmentExpression" && p.operator === "=" && has(old, text(p.left))) {
        stepped.add(text(p.left));
        return ["step", p];
      }
      if (p.type === "Property" && some(old, (x) => member(x) && (p.computed ? x.computed && text(x.property) === text(p.key) : !x.computed && x.property.name === p.key.name))) return ["step", p];
      if (calls2(p, /^set$/) && got(old, p)) {
        stepped.add(text(p.callee));
        return ["step", p];
      }
      if (p.type === "VariableDeclarator") {
        const k = kept.find(([name2, goes]) => name2 === p.id.name && goes(old));
        if (k) {
          stepped.add(k[2]);
          return ["step", p];
        }
      }
      if (!FN.test(p.type)) continue;
      const first = p.params[0], call = up && calls2(up, /^reduce(Right)?$/) && up.arguments[0] === p;
      if (call && first && some(old, (x) => x.type === "Identifier" && some(first, (y) => y.type === "Identifier" && y.name === x.name))) return ["given", up];
      if (i2 === path.length - 2 && p.body === path[i2 + 1] && up?.type === "CallExpression" && up.arguments.includes(p) && !calls2(up, EACH) && first?.type === "Identifier" && old.type === "Identifier" && old.name === first.name) return ["step", up];
      const name = (p.id || (up?.type === "VariableDeclarator" ? up.id : /^(Property|MethodDefinition|PropertyDefinition)$/.test(up?.type) ? up.key : null))?.name;
      if (name && some(old, (x) => x.type === "Identifier" && x.name === name)) return ["step", path[path.length - 1]];
    }
  }
  const later = [];
  (function walk3(n) {
    const p = path[path.length - 1], v = Math.abs(size(n));
    if (p && v === 1) {
      if (p.type === "AssignmentExpression" && /^[-+]=$/.test(p.operator)) {
        stepped.add(text(p.left));
        put(n, "step", p);
      } else if (p.type === "BinaryExpression" && (p.operator === "+" || p.operator === "-" && p.right === n)) {
        const o = owner2(p.left === n ? p.right : p.left);
        put(n, ...o || ["plus", p]);
      } else if (p.type === "ArrowFunctionExpression" && p.body === n) put(n, "when", p);
      else if (calls2(p, /^reduce(Right)?$/) && p.arguments[1] === n) {
        const o = owner2(p.arguments[0]);
        if (o) put(n, "step", p);
      } else later.push([n, path.slice()]);
    }
    if (p?.type === "ConditionalExpression" && n !== p.test && v <= 1 && [p.consequent, p.alternate].every((b) => Math.abs(size(b)) <= 1)) put(n, "when", p.test, { is: size(p.consequent) !== 0 });
    if (n.type === "UpdateExpression") stepped.add(text(n.argument));
    if (v >= 0) return;
    path.push(n);
    children3(n).forEach(walk3);
    path.pop();
  })(ast);
  for (const [n, up] of later) {
    let i2 = up.length - 1;
    while (up[i2].type === "ConditionalExpression") i2--;
    const p = up[i2], marks = i2 < up.length - 1 && some(p, (x) => /^(step|given)$/.test(found.get(x)?.sort));
    if (marks || p.type === "AssignmentExpression" && p.operator === "=" && member(p.left) && p.left.computed && stepped.has(text(p.left)) || calls2(p, /^set$/) && stepped.has(text(p.callee))) put(n, "step", p, { first: true });
  }
  return found;
}
function tallied(n, any) {
  if (n.t === "lit") return /^(step|given)$/.test(n.tally?.sort) || !!any && n.tally?.sort === "once";
  if (n.t !== "op" || n.op !== "+" && n.op !== "-") return false;
  return n.by !== void 0 || n.args.some((a) => a.tally && (any || a.tally.sort !== "once") && (a.tally.sort !== "plus" || again(n, a)));
}
function again(n, one) {
  const stack = n.args.filter((a) => a !== one).map((a) => [a, true]);
  for (let left2 = 40; stack.length && left2--; ) {
    const [x, sum3] = stack.pop();
    if (x === one || sum3 && x.tally) return true;
    if (x.t === "op") for (const a of x.args) stack.push([a, sum3 && (x.op === "+" || x.op === "-")]);
  }
  return false;
}
function empty2(root3, leaf, begins, kids5) {
  return leaf?.v === 0 && within2(root3, kids5, (n) => n.t === "op" && (n.op === "+" && begins || tallied(n)) && n.args.some((a) => a.t === "lit" && a.id === leaf.id));
}
function countedFrom(root3, leaf, kids5) {
  if (!Number.isInteger(leaf?.v) || Math.abs(leaf.v) <= 1) return false;
  return within2(root3, kids5, (n) => n.t === "op" && n.op === "-" && n.args.length === 2 && n.args[0].t === "lit" && n.args[0].id === leaf.id && tallied(n.args[1]));
}
function within2(root3, kids5, f) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (f(n)) return true;
    stack.push(...kids5(n));
  }
  return false;
}

// src/touching.js
var WORD2 = /[\p{L}\p{N}_]/u;
var DIGIT = /\d/;
var OPEN = /[\s(:=,;[\p{Sc}]/u;
function takes(parts, i2, now2) {
  const p = parts[i2], was = p.v, left2 = parts[i2 - 1], right = parts[i2 + 1];
  if (p.num || !now2 || now2 === was) return false;
  if (right) {
    const c = now2[now2.length - 1], own4 = was[was.length - 1], next2 = right.v[0], fresh = c !== own4 || now2.length > was.length && now2.endsWith(was.slice(-1)) && now2.startsWith(was);
    const before2 = now2.length > 1 ? now2[now2.length - 2] : left2 ? left2.v[left2.v.length - 1] : "";
    const number4 = DIGIT.test(next2) || right.num;
    if (number4 && fresh) {
      if (DIGIT.test(c) && (!DIGIT.test(own4) || /(^|\D)0+$/.test(was))) return true;
      if (/[-\u2212.]/.test(c) && DIGIT.test(next2) && (!before2 || OPEN.test(before2))) return true;
    }
    if (number4 && /(^|[\s(:=,;])[-\u2212]\p{Sc}$/u.test(now2) && !/[-\u2212]\p{Sc}$/u.test(was)) return true;
    if (!right.num && fresh && WORD2.test(next2) && WORD2.test(c) && !WORD2.test(own4)) return true;
  }
  if (left2) {
    const c = now2[0], own4 = was[0], last2 = left2.v[left2.v.length - 1], fresh = c !== own4 || now2.length > was.length && now2.endsWith(was);
    if (left2.num || DIGIT.test(last2)) {
      if (DIGIT.test(c) && fresh && !DIGIT.test(own4)) return true;
      if (DIGIT.test(last2) && /^[.,]\d/.test(now2) && !/^[.,]\d/.test(was)) return true;
      if (/(^|\D)\d{1,3}$/.test(left2.v) && /^[\s'_]\d{3}(?!\d)/.test(now2) && !/^[\s'_]\d/.test(was)) return true;
    }
    if (!left2.num && fresh && WORD2.test(last2) && WORD2.test(c) && !WORD2.test(own4)) return true;
  }
  return false;
}
var takesAny = (parts, g) => !!g.lit && typeof g.text === "string" && !g.key && parts.some((p, i2) => p.t === "lit" && p.id === g.lit.id && takes(parts, i2, g.text));

// src/solve.js
var kids = (n) => n.t === "op" || n.t === "fn" || n.t === "pick" ? n.args : n.t === "cat" ? n.parts : n.t === "fmt" ? [n.num] : n.t === "parse" ? [n.str] : n.src ? [n.src] : [];
function leaves(root3) {
  const seen = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map(), stack = [root3], letters3 = [];
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen.has(n)) continue;
    seen.add(n);
    if (isLetter(n)) {
      if (textSource(n.str)) letters3.push(n);
      continue;
    }
    if (n.t === "lit" && (typeof n.v === "number" || typeof n.v === "bigint")) out.set(n, n);
    else if (n.t === "parse" && textSource(n.str) && (Number.isFinite(n.v) || typeof n.v === "bigint")) {
      out.set(n, n);
      continue;
    }
    stack.push(...kids(n));
  }
  for (const l of single(letters3)) out.set(l, l);
  spend(seen.size);
  return [...out.values()];
}
function allLits(root3) {
  const seen = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.t === "lit") ids.add(n.id);
    stack.push(...kids(n));
  }
  spend(seen.size);
  return ids;
}
function textSource(n) {
  const p = flat(n);
  if (p.length !== 1) {
    const l = p.map(textSource);
    return l[0] && l.every((x) => x === l[0]) ? l[0] : null;
  }
  n = p[0];
  return n.t === "lit" ? n : n.t === "sub" || n.t === "map" || n.t === "key" ? textSource(n.src) : n.t === "fn" && n.args.length === 1 && typeof n.args[0].v === "string" ? textSource(n.args[0]) : null;
}
var GONE = {};
var power = (a, b) => {
  if (typeof a === "bigint" && typeof b === "bigint" && a.toString(16).length * Number(b) > 25e4) throw GONE;
  return a ** b;
};
function plan(root3, leaf) {
  const dep = /* @__PURE__ */ new Map(), order = [], stack = [[root3, 0]];
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top;
    if (dep.has(n)) {
      stack.pop();
      continue;
    }
    if (n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id) {
      dep.set(n, true);
      stack.pop();
      continue;
    }
    const ks = kids(n);
    if (i2 < ks.length) {
      top[1]++;
      if (!dep.has(ks[i2])) stack.push([ks[i2], 0]);
      continue;
    }
    const d = ks.some((k) => dep.get(k));
    dep.set(n, d);
    if (d) order.push(n);
    stack.pop();
  }
  spend(dep.size);
  const place3 = new Map(order.map((n, i2) => [n, i2 + 1])), fixed2 = [], val = new Array(order.length + 1);
  const isLeaf = (n) => n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id;
  const where = (n) => isLeaf(n) ? 0 : place3.get(n) ?? -fixed2.push(n.v);
  const kind = { op: 1, cat: 2, fn: 3, pick: 4, sub: 5 }, steps = [];
  const get = (p) => {
    const v = p < 0 ? fixed2[-p - 1] : val[p];
    if (v === void 0) throw GONE;
    return v;
  };
  const run2 = (x) => {
    if (!steps.length) for (const n of order) steps.push({ n, k: kind[n.t] || 0, f: n.t !== "op" ? n.f : n.op === "**" ? power : OPS[n.op], from: kids(n).map(where) });
    val[0] = x;
    for (let i2 = 0; i2 < steps.length; i2++) {
      const { n, k, f, from: from2 } = steps[i2];
      let v;
      try {
        if (k === 1) v = from2.length === 2 ? f(get(from2[0]), get(from2[1])) : f(...from2.map(get));
        else if (k === 2) {
          v = "";
          for (const p of from2) v += get(p);
        } else if (k === 3) v = f(...from2.map(get));
        else if (k === 4) {
          const i3 = get(from2[0]);
          v = i3 === n.args[0].v ? get(from2[1]) : n.list[i3];
        } else if (k === 5) v = get(from2[0]).slice(n.s, n.e);
        else v = f(get(from2[0]));
      } catch {
        v = void 0;
      }
      val[i2 + 1] = v;
    }
    return isLeaf(root3) ? x : place3.has(root3) ? val[place3.get(root3)] : root3.v;
  };
  const safely = (x) => {
    spend(order.length);
    try {
      return run2(x);
    } catch {
      return void 0;
    }
  };
  return { run: safely, dep, size: order.length, big: [leaf, root3, ...order].some((n) => typeof n.v === "bigint"), isDep: (n) => dep.get(n) === true, odd: (x) => order.some((n) => misplaced(n, (a) => a === leaf || a.t === "lit" && leaf.t === "lit" && a.id === leaf.id, x)) };
}
var turn = (c, half, ...ways) => ways.map((x) => x + Math.round((c - x) / (half * Math.PI)) * half * Math.PI).sort((a, b) => Math.abs(a - c) - Math.abs(b - c))[0];
var INV = {
  "+": (t, i2, o) => t - o,
  "-": (t, i2, o) => i2 ? o - t : t + o,
  "*": (t, i2, o) => t / o,
  "/": (t, i2, o) => i2 ? o / t : t * o,
  "**": (t, i2, o, c) => i2 ? Math.log(t) / Math.log(o) : (c < 0 && o % 2 === 0 ? -1 : 1) * (t < 0 && Math.abs(o % 2) === 1 ? -((-t) ** (1 / o)) : t ** (1 / o)),
  "%": (t, i2, o, c) => i2 ? NaN : Math.trunc(c / o) * o + t,
  "|": (t, i2, o) => o === 0 ? t : NaN,
  neg: (t) => -t,
  abs: (t, i2, o, c) => c < 0 ? -t : t,
  round: (t) => t,
  floor: (t) => t,
  ceil: (t) => t,
  trunc: (t) => t,
  fround: (t) => t,
  sqrt: (t) => t * t,
  "Date.at": (t) => t,
  cbrt: (t) => t ** 3,
  exp: (t) => Math.log(t),
  log: (t) => Math.exp(t),
  log2: (t) => 2 ** t,
  log10: (t) => 10 ** t,
  expm1: (t) => Math.log1p(t),
  log1p: (t) => Math.expm1(t),
  asin: (t) => Math.sin(t),
  acos: (t) => Math.cos(t),
  atan: (t) => Math.tan(t),
  sinh: (t) => Math.asinh(t),
  cosh: (t, i2, o, c) => c < 0 ? -Math.acosh(t) : Math.acosh(t),
  tanh: (t) => Math.atanh(t),
  asinh: (t) => Math.sinh(t),
  acosh: (t) => Math.cosh(t),
  atanh: (t) => Math.tanh(t),
  // These give the same number again and again. The nearest place to today's is meant.
  sin: (t, i2, o, c) => turn(c, 2, Math.asin(t), Math.PI - Math.asin(t)),
  cos: (t, i2, o, c) => turn(c, 2, Math.acos(t), -Math.acos(t)),
  tan: (t, i2, o, c) => turn(c, 1, Math.atan(t)),
  max: (t) => t,
  min: (t) => t
};
function algebra(root3, leaf, p, target) {
  let n = root3, t = target;
  while (!(n === leaf || n.t === "lit" && n.id === leaf.id)) {
    if (n.t !== "op" || !INV[n.op]) return NaN;
    const d = n.args.map((a, i3) => p.isDep(a) ? i3 : -1).filter((i3) => i3 >= 0);
    if (d.length !== 1) return NaN;
    const i2 = d[0], other = n.args.length === 2 ? n.args[1 - i2].v : void 0;
    t = INV[n.op](t, i2, other, n.args[i2].v);
    if (!Number.isFinite(t)) return NaN;
    n = n.args[i2];
  }
  return t;
}
function search(g, x0, target) {
  const h = (x) => {
    const v = g(x);
    return typeof v === "number" ? v - target : NaN;
  };
  const h0 = h(x0);
  if (h0 === 0) return x0;
  const unit2 = Math.max(Math.abs(x0), 1e-3);
  const between = (a, b, ha) => {
    for (let i2 = 0; i2 < 120; i2++) {
      const m = (a + b) / 2;
      if (m === a || m === b) break;
      const hm = h(m);
      if (hm === 0) return m;
      if (hm * ha < 0) b = m;
      else {
        a = m;
        ha = hm;
      }
    }
    return Math.abs(h(a)) < Math.abs(h(b)) ? a : b;
  };
  let L = x0, hL = h0, R2 = x0, hR = h0;
  for (let k = 0; k < 90; k++) {
    const s = unit2 * 0.01 * 1.35 ** k;
    for (const dir of x0 >= 0 ? [1, -1] : [-1, 1]) {
      const x = x0 + dir * s, hx = h(x);
      if (hx === 0) return x;
      const prev = dir > 0 ? hR : hL, px = dir > 0 ? R2 : L;
      if (Number.isFinite(hx) && Number.isFinite(prev) && hx * prev < 0) {
        return between(px, x, prev);
      }
      if (!Number.isFinite(hx) && Number.isFinite(prev)) {
        let a = px, b = x;
        for (let i2 = 0; i2 < 60; i2++) {
          const m = (a + b) / 2, hm = h(m);
          if (hm === 0) return m;
          if (!Number.isFinite(hm)) b = m;
          else if (hm * prev < 0) return between(a, m, prev);
          else a = m;
        }
      }
      if (dir > 0) {
        R2 = x;
        hR = hx;
      } else {
        L = x;
        hL = hx;
      }
    }
  }
  return NaN;
}
function onward(g, x0, target) {
  let a = x0, x = x0 + Math.max(Math.abs(x0), 1e-3) * 0.01, ha = g(a) - target;
  for (let i2 = 0; i2 < 12; i2++) {
    const hx = g(x) - target;
    if (hx === 0 || !Number.isFinite(hx) || hx === ha) return hx === 0 ? x : NaN;
    const next2 = x - hx * (x - a) / (hx - ha);
    a = x;
    ha = hx;
    x = next2;
    if (x === a) return x;
  }
  return x;
}
function shortest(x, accept) {
  if (!Number.isFinite(x)) return null;
  if (x === 0) return accept(0) ? 0 : null;
  const e = Math.floor(Math.log10(Math.abs(x)));
  for (let k = 1; k <= 17; k++) {
    const c = Number(x.toPrecision(k)), step2 = 10 ** (e - k + 1);
    const near2 = [c, Number((c + step2).toPrecision(k)), Number((c - step2).toPrecision(k))].sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
    for (const y of near2) if (accept(y)) return y === 0 ? 0 : y;
  }
  return accept(x) ? x : null;
}
function solveLeaf(root3, leaf, target, accept, also) {
  const p = plan(root3, leaf);
  if (!p.isDep(root3) && root3 !== leaf) return null;
  if (p.big && !(typeof leaf.v === "number" && !Number.isInteger(leaf.v))) return solveBig(root3, leaf, target, (x) => accept(x) && (!also || also(x)), p, INV);
  let work = 12e6;
  const aim = typeof target === "bigint" ? Number(target) : target;
  const run2 = (x) => (work -= p.size) > 0 ? p.run(x) : NaN, near2 = p.big ? (x) => {
    const v = run2(x);
    return typeof v === "bigint" ? Number(v) : v;
  } : run2;
  const ok = (x) => {
    if (p.odd(x)) return false;
    const v = run2(x);
    return v !== void 0 && (typeof v === "number" ? Number.isFinite(v) && accept(v) : accept(v)) && (!also || also(x));
  };
  for (const [i2, get] of [() => algebra(root3, leaf, p, target), () => search(near2, leaf.v, aim), () => onward(near2, leaf.v, aim)].entries()) {
    const x = get(), y = shortest(x, ok);
    if (y === null || i2 === 2 && Number.isInteger(leaf.v) && !Number.isInteger(y)) continue;
    if (Number.isInteger(leaf.v) && !Number.isInteger(y)) {
      for (const z of [Math.round(y), Math.floor(y), Math.ceil(y)]) if (z !== leaf.v && ok(z)) return z === 0 ? 0 : z;
    }
    return y;
  }
  return null;
}
function diff(a, b) {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0;
  while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  return { s, e: a.length - e, mid: b.slice(s, b.length - e) };
}
function human(text) {
  const m = String(text).replace(/[\s,_\u00a0\u202f]/g, "").match(/^[^\d.+-]*\(?([-+\u2212]?)[^\d.]*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+)[^\d]*$/i);
  if (!m) return NaN;
  return (m[1] && m[1] !== "+" || /^\(.*\)$/.test(String(text).trim()) ? -1 : 1) * Number(m[2]);
}
function textGoals(n, text, many) {
  if (n.v === text) return [];
  switch (n.t) {
    case "lit":
      return typeof n.v === "string" ? [{ lit: n, text }] : [];
    case "sub": {
      const g = textGoals(n.src, n.src.v.slice(0, n.s) + text + n.src.v.slice(n.e), many);
      if (g[0] && n.src.t === "lit") g[0].at = [n.s, n.e, text];
      return g.map((x) => x.num && !(n.src.t === "fmt" ? alike(n.src.f, text, n.v) : n.v === text) ? { ...x, fair: false } : x);
    }
    case "key":
      return textGoals(n.src, text, many).map((g) => ({ ...g, key: n, name: text }));
    case "case": {
      const d = diff(n.v, text), s = n.src.v, mid = flat(n.src).some((p) => p.t !== "lit") && n.f(d.mid) === d.mid ? d.mid.toLowerCase() : d.mid;
      return textGoals(n.src, s.slice(0, d.s) + mid + s.slice(d.e), many);
    }
    case "fn":
      return guesses(n, text).flatMap(([a, to]) => typeof to === "string" ? textGoals(a, to, many) : [{ num: a, target: to, accept: (x) => n.f(...n.args.map((b) => b === a ? x : b.v)) === text }]);
    case "pick":
      return n.list.includes(text) ? [] : textGoals(n.args[1], text, many);
    case "map": {
      const s = n.back(n, text);
      return s === null ? [] : textGoals(n.src, s, many);
    }
    case "pad": {
      const by = unpad(n.f, n.side, text, n.pad.length);
      if (by.length) return once(by.flatMap((x2) => textGoals(n.src, x2, many)));
      const x = n.side === "padStart" && text.startsWith(n.pad[0]) ? text.replace(new RegExp("^" + n.pad[0].replace(/\W/g, "\\$&") + "+(?=.)"), "") : n.side === "padEnd" ? text.slice(0, text.length - n.pad.length) : text;
      return textGoals(n.src, x, many).map((g) => g.num && n.pad[0] !== " " ? { ...g, fair: false } : g);
    }
    case "fmt": {
      const g = numberGoal(n, text);
      return g ? [g] : [];
    }
    case "cat": {
      const [first, last2] = n.holds ? wholes(n, text, textGoals) : [[], []];
      const parts = flat(n), d = diff(n.v, text), out = [], lost2 = belongsToLost(parts, d);
      let at2 = 0, between = false;
      for (const [i2, p] of parts.entries()) {
        const a = at2, b = at2 + p.v.length;
        at2 = b;
        if (a > d.s || b < d.e || lost2 && !p.num) continue;
        if (a === d.s && b === d.e) between = true;
        const now2 = text.slice(a, text.length - (n.v.length - b));
        if (!takes(parts, i2, now2)) out.push(...textGoals(p, now2, many));
      }
      const one = uncut(parts, n.v, text) || (out.length ? out : joined(parts, n.v, text, d));
      let got = one.length ? one : regrouped(parts, n.v, text, d);
      if (many && (!got.length || between)) got = [...many(n, text).filter((g) => !takesAny(parts, g)), ...got];
      return first.length || last2.length ? once([...first, ...got, ...last2]) : got;
    }
  }
  return [];
}
function replay(root3, leaf, x) {
  const p = plan(root3, leaf);
  return root3 === leaf ? x : p.isDep(root3) ? p.run(x) : root3.v;
}
function moves(root3, leaf, x) {
  const p = plan(root3, leaf);
  return p.isDep(root3) && p.run(x) !== root3.v || root3 === leaf;
}
function depth(root3, leaf) {
  let level = [root3], d = 0;
  const seen = new Set(level);
  while (level.length) {
    const next2 = [];
    for (const n of level) {
      if (n === leaf || n.t === "lit" && n.id === leaf.id) return d;
      for (const k of kids(n)) if (!seen.has(k)) {
        seen.add(k);
        next2.push(k);
      }
    }
    level = next2;
    d++;
  }
  return d;
}
function joined(parts, whole2, text, d) {
  const home2 = (n) => {
    if (n.t === "map") return n.src.v === n.v ? home2(n.src) : null;
    if (n.t === "case") {
      const h = home2(n.src);
      return h && { ...h, up: n };
    }
    if (n.t === "sub") {
      const h = home2(n.src);
      return h && !h.up ? { lit: h.lit, s: h.s + n.s, e: h.s + n.e } : null;
    }
    return n.t === "lit" && typeof n.v === "string" ? { lit: n, s: 0, e: n.v.length } : null;
  };
  let at2 = 0, first = -1, last2 = -1;
  const starts = parts.map((p) => {
    const x = at2;
    at2 += p.v.length;
    return x;
  });
  parts.forEach((p, i2) => {
    if (starts[i2] + p.v.length > d.s && starts[i2] < Math.max(d.e, d.s + 1)) {
      if (first < 0) first = i2;
      last2 = i2;
    }
  });
  if (first < 0) return [];
  for (const [i2, j] of [[first, last2], [Math.max(first - 1, 0), last2]]) {
    const homes4 = parts.slice(i2, j + 1).map(home2);
    if (homes4.length < 2 || homes4.some((h, k) => !h || h.lit !== homes4[0].lit || k && h.s !== homes4[k - 1].e)) continue;
    const lit = homes4[0].lit, end = homes4[homes4.length - 1].e;
    let now2 = text.slice(starts[i2], text.length - (whole2.length - starts[j] - parts[j].v.length));
    const n = homes4[0].e - homes4[0].s;
    if (homes4[0].up && homes4[0].up.v !== homes4[0].up.src.v) now2 = homes4[0].up.v === homes4[0].up.v.toUpperCase() ? now2.slice(0, n).toLowerCase() + now2.slice(n) : now2.slice(0, n).toUpperCase() + now2.slice(n);
    return [{ lit, text: lit.v.slice(0, homes4[0].s) + now2 + lit.v.slice(end) }];
  }
  return [];
}
var KNOWN = new Set([Math, Number].flatMap((o) => Object.getOwnPropertyNames(o).map((k) => o[k])).filter((v) => typeof v === "number" && v !== 1));
function unwritten(root3, lost2, letters3) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.now || !letters3 && isLetter(n)) return true;
    if (!lost2 && tallied(n)) return true;
    if (n.t === "op" && !(lost2 && n.by !== void 0) && n.args.some((a) => a.t === "k" && !a.given && /^(number|string|boolean|bigint)$/.test(typeof a.v) && !KNOWN.has(a.v))) return true;
    stack.push(...kids(n));
  }
  spend(seen.size);
  return false;
}

// src/letters.js
var visible = /^[!-~ ]$/;
var odd = /[\p{C}\p{Z}]/u;
var spell = (x, was) => {
  if (!Number.isInteger(x) || x < 0 || x > 1114111) return null;
  const s = String.fromCodePoint(x);
  return visible.test(was) ? visible.test(s) ? s : null : odd.test(s) && s !== " " ? null : s;
};
var code = Object.assign((s) => s.codePointAt(0), { spell });
var isLetter = (n) => n.t === "parse" && n.f === code;
function letterCode(n, i2, v) {
  i2 = Math.trunc(i2) || 0;
  if (!(v >= 0)) return void 0;
  const s = slice(n, i2, i2 + (v > 65535 ? 2 : 1));
  return s.t !== "k" && code(s.v) === v && !(v >= 55296 && v < 57344) ? mk("parse", v, { str: s, f: code }) : void 0;
}
var letterOf = (n) => isLetter(n) ? n.str : null;
function single(letters3) {
  const by = /* @__PURE__ */ new Map();
  for (const l of letters3) {
    const s = textSource(l.str);
    by.set(s, by.has(s) ? null : l);
  }
  return [...by.values()].includes(null) || by.size > 2 ? [] : [...by.values()];
}

// src/edge.js
var shy = /* @__PURE__ */ new WeakSet();
var twins = /* @__PURE__ */ new WeakMap();
var anyShy = false;
var isPrim = (x) => x === null || typeof x !== "object" && typeof x !== "function";
var make = (t, v, props) => Object.assign(new N(t, v), props);
var attempt5 = (f) => {
  try {
    return f();
  } catch {
    return void 0;
  }
};
var isRecord = (x) => !isPrim(x) && !shy.has(x) && !Array.isArray(x) && ((p) => p === Object.prototype || p === null)(Object.getPrototypeOf(x));
function snap(args) {
  const found = /* @__PURE__ */ new Set();
  let left2 = 400;
  const go = (x) => {
    if (--left2 < 0) throw 0;
    if (x instanceof N) {
      found.add(x);
      return x;
    }
    if (isPrim(x)) return x;
    const arr = Array.isArray(x);
    if (!arr && !isRecord(x) || shy.has(x)) throw 0;
    const c = arr ? [] : Object.create(Object.getPrototypeOf(x));
    for (const k of Object.keys(x)) {
      const d = Object.getOwnPropertyDescriptor(x, k);
      if (d.get || d.set) throw 0;
      c[k] = go(d.value);
    }
    if (arr) c.length = x.length;
    return c;
  };
  try {
    return { shape: args.map(go), ns: [...found] };
  } catch {
    return null;
  }
}
var fill = (x, val) => x instanceof N ? val(x) : isPrim(x) ? x : Array.isArray(x) ? Object.assign(Array(x.length), Object.fromEntries(Object.keys(x).map((k) => [k, fill(x[k], val)]))) : Object.assign(Object.create(Object.getPrototypeOf(x)), Object.fromEntries(Object.keys(x).map((k) => [k, fill(x[k], val)])));
function lift(v, ns, run2, own4 = () => true) {
  if (!ns.length) return v;
  const go = (x, path) => {
    if (typeof x === "string" && own4(x) || typeof x === "number") return make("fn", x, { args: ns, f: (...vals) => attempt5(() => path.reduce((o, k) => o[k], run2((n) => vals[ns.indexOf(n)]))) });
    if (Array.isArray(x)) return x.map((y, i2) => go(y, [...path, i2]));
    if (isRecord(x)) return Object.fromEntries(Object.keys(x).map((k) => [k, go(x[k], [...path, k])]));
    return x;
  };
  return go(v, []);
}
var form = (s) => new URLSearchParams([["", s]]).toString().slice(1);
var CODES2 = [[(s) => s, (s) => s], [encodeURIComponent, decodeURIComponent], [form, (s) => decodeURIComponent(s.replace(/\+/g, " "))]];
var spots = (text, part) => {
  const out = [];
  for (let i2 = text.indexOf(part); i2 >= 0 && out.length < 60; i2 = text.indexOf(part, i2 + 1)) {
    out.push(i2);
    if (i2 >= text.length) break;
  }
  return out;
};
function guesses(n, text) {
  const out = [], v = n.v, d = diff(v, text);
  let left2 = 400;
  for (const [i2, a] of n.args.entries()) {
    const seen = /* @__PURE__ */ new Set([a.v]), number4 = typeof a.v === "number";
    const offer = (to) => {
      if (to === void 0 || seen.has(to) || typeof to !== typeof a.v || number4 && !Number.isFinite(to) || --left2 < 0) return;
      seen.add(to);
      if (n.f(...n.args.map((b) => b === a ? to : b.v)) === text) out.push([a, to]);
    };
    if (typeof a.v !== "string" && !number4) continue;
    if (n.back) for (const to of [attempt5(() => n.back(text, i2, n.args.map((b) => b.v), v))].flat()) offer(to);
    for (const [enc2, dec2] of number4 ? CODES2.slice(0, 1) : CODES2) attempt5(() => {
      const part = enc2(String(a.v));
      if (part) for (const at2 of spots(v, part)) {
        const end = v.length - at2 - part.length, mid = text.slice(at2, text.length - end);
        if (text.length >= at2 + end && text.slice(0, at2) === v.slice(0, at2) && text.slice(text.length - end) === v.slice(at2 + part.length)) offer(number4 ? mid.trim() ? Number(mid) : void 0 : attempt5(() => dec2(mid)));
      }
      if (number4) return;
      for (const [was, now2] of [[v, text], [v.slice(d.s, d.e), d.mid], [v.slice(Math.max(d.s - 1, 0), d.e + 1), text.slice(Math.max(d.s - 1, 0), d.s + d.mid.length + 1)]]) {
        const w = enc2(was), z = enc2(now2);
        if (w || was === v) for (const at2 of spots(a.v, w)) offer(a.v.slice(0, at2) + z + a.v.slice(at2 + w.length));
      }
    });
    if (number4) {
      const t = human(text);
      offer(t);
      offer(-t);
    }
  }
  return out;
}
function createEdge(c) {
  const { G, def, special, invoke, text, truthy, ours, mine, record, attr, written: written5, outputs, blind, owner: owner2, html, front } = c;
  const plain2 = (x) => typeof x === "function" ? x : deep(x);
  const same2 = (a, b) => Object.is(a, b) || typeof a === "object" && a && JSON.stringify(a) === JSON.stringify(b);
  const has = (n) => n instanceof N;
  const pure2 = /* @__PURE__ */ new Map(), recipe = (o, names4, arity, back2) => {
    for (const k of names4.split(" ")) if (typeof o?.[k] === "function") pure2.set(o[k], { arity, back: back2 });
  };
  recipe(G, "encodeURIComponent", 1, (t) => decodeURIComponent(t));
  recipe(G, "encodeURI", 1, (t) => decodeURI(t));
  recipe(G, "escape", 1, (t) => unescape(t));
  recipe(G, "decodeURIComponent", 1, (t) => encodeURIComponent(t));
  recipe(G, "decodeURI", 1, (t) => encodeURI(t));
  recipe(G, "unescape", 1, (t) => escape(t));
  recipe(G, "btoa", 1, (t) => atob(t));
  recipe(G, "atob", 1, (t) => btoa(t));
  recipe(G.CSS, "escape", 1);
  recipe(Intl.ListFormat?.prototype, "format", 1);
  recipe(Intl.RelativeTimeFormat?.prototype, "format", 2);
  recipe(Intl.DisplayNames?.prototype, "of", 1, (t, i2, vals, v, me) => codesFor(t, me));
  recipe(Intl, "getCanonicalLocales", 1, (t) => t);
  const SP3 = String.prototype;
  recipe(SP3, "normalize toWellFormed", 1);
  recipe(SP3, "toUpperCase toLowerCase toLocaleUpperCase toLocaleLowerCase", 1, (t, i2, [s], v) => {
    const d = diff(v, t);
    return [s.length === v.length ? s.slice(0, d.s) + d.mid + s.slice(d.e) : void 0, t, t.toLowerCase(), t.toUpperCase()];
  });
  recipe(SP3, "repeat", 1, (t, i2, vals, v) => {
    const s = vals.find((x) => typeof x === "string");
    return typeof vals[i2] === "number" ? t.length / (s === void 0 ? v.length / vals[i2] : s.length) : t.slice(0, t.length / (v.length / s.length));
  });
  const wordy = new Set("encodeURIComponent encodeURI escape decodeURIComponent decodeURI unescape btoa atob".split(" ").map((k) => G[k]).filter(Boolean)), worded = (x) => isPrim(x) || has(x) ? x : text(x);
  function again2(f, self, a, r, { arity, back: back2 }) {
    const s = snap([self instanceof N || isPrim(self) ? self : null, ...a.slice(0, arity)]);
    if (!s || !s.ns.length || typeof r !== "string" && !Array.isArray(r)) return r;
    const me = u(self), n = lift(r, s.ns, (val) => {
      const [x, ...rest2] = fill(s.shape, val);
      if (f === SP3.repeat && String(self instanceof N ? x : me).length * rest2[0] > 1e5 + 20 * r.length) return void 0;
      return Reflect.apply(f, self instanceof N ? x : me, rest2);
    });
    for (const x of [n].flat()) x.back = back2 && ((...y) => back2(...y, me));
    return n;
  }
  def(String, "fromCharCode fromCodePoint", (self, a, s, f) => {
    const r = Reflect.apply(f, String, a.map(plain2));
    if (!a.some(has)) return r;
    const out = cat(a.map((x) => has(x) ? letterOf(x) || make("fn", f.call(String, x.v), { args: [x], f: (v) => attempt5(() => f.call(String, v)), back: (t) => t.length === String.fromCodePoint(t.codePointAt(0)).length ? t.codePointAt(0) : void 0 }) : f.call(String, plain2(x))));
    return out.v === r ? out : r;
  });
  def(String, "raw", (self, a, s, f) => {
    const raw = a[0]?.raw;
    if (!Array.isArray(raw)) return call(f, self, a, s);
    const parts2 = raw.flatMap((x, i2) => i2 && i2 < a.length ? [text(a[i2]), text(x)] : [text(x)]);
    return parts2.some(has) ? cat(parts2) : parts2.join("");
  });
  const AP3 = Array.prototype;
  def(AP3, "toString", (self, a, s, f) => {
    const j = self?.join;
    return typeof j === "function" ? invoke(j, self, [], s) : Reflect.apply(f, u(self), []);
  });
  const made2 = /* @__PURE__ */ new WeakMap(), kinds = /* @__PURE__ */ new Map();
  const kind = (C, reads2, writes2) => {
    if (C) kinds.set(C, { reads: new Map(reads2.split(" ").map((k) => [C.prototype[k], k])), writes: new Map(writes2.split(" ").map((k) => [C.prototype[k], k])) });
  };
  kind(G.URLSearchParams, "get getAll toString", "set append delete sort");
  kind(G.URL, "toString toJSON", "");
  const reach = (o, path) => path.reduce((x, k) => x[k], o);
  const perform = (o, e, val) => {
    const t = reach(o, e.path), a = fill(e.shape, val);
    if (e.set) t[e.name] = a[0];
    else t[e.name](...a);
  };
  const now2 = (n) => n.v;
  function begin2(C, x, a) {
    const s = snap(a.map((y) => made2.has(y) ? text(y) : y)), twin = s && attempt5(() => new C(...fill(s.shape, now2)));
    if (twin) made2.set(x, { root: { C, twin, first: s, steps: [], ns: new Set(s.ns) }, path: [], kind: kinds.get(C) });
    return x;
  }
  function step2(o, name, a, set) {
    const m = made2.get(o), s = snap(a);
    if (!s || m.root.steps.length >= 100) {
      m.root.dead = true;
      return;
    }
    const e = { path: m.path, name, set, ...s };
    m.root.steps.push(e);
    s.ns.forEach((n) => m.root.ns.add(n));
    if (attempt5(() => (perform(m.root.twin, e, now2), true)) === void 0) m.root.dead = true;
  }
  function ask(o, r, read3) {
    const { root: root3, path } = made2.get(o), upto2 = root3.steps.length;
    if (root3.dead || !root3.ns.size || !same2(attempt5(() => read3(reach(root3.twin, path))), r)) return r;
    return lift(r, [...root3.ns], (val) => {
      const x = new root3.C(...fill(root3.first.shape, val));
      for (const e of root3.steps.slice(0, upto2)) perform(x, e, val);
      return read3(reach(x, path));
    });
  }
  const pairs = (q) => ask(q, [...q], (x) => [...x]);
  if (G.URLSearchParams) {
    const Q = G.URLSearchParams.prototype, listed2 = (pick) => (self, a, s, f) => made2.has(self) ? pairs(self).map(pick)[Symbol.iterator]() : call(f, self, a, s);
    def(Q, "entries", listed2((e) => e));
    def(Q, "keys", listed2((e) => e[0]));
    def(Q, "values", listed2((e) => e[1]));
    def(Q, "forEach", (self, a, s, f) => {
      let i2 = 0;
      return f.call(self, function(v, k, q) {
        const e = made2.has(self) && pairs(self)[i2++], ok = e && u(e[0]) === k && u(e[1]) === v;
        return invoke(a[0], this, ok ? [e[1], e[0], q] : [v, k, q]);
      }, u(a[1]));
    });
    const from2 = special.get(Object.fromEntries);
    special.set(Object.fromEntries, (self, a, s, f) => made2.has(a[0]) && from2 ? from2(self, [pairs(a[0]).map(([k, v]) => [u(k), v])], s, f, "fromEntries") : from2(self, a, s, f, "fromEntries"));
  }
  const store2 = createBytes(c.tells), sizes = /* @__PURE__ */ new WeakMap(), BYTES = new Map(["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float16Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array"].filter((k) => G[k]).map((k) => [G[k], kindOf(k)]));
  const TA = Object.getPrototypeOf(Uint8Array), TP2 = TA.prototype, typeOf = Object.getOwnPropertyDescriptor(TP2, Symbol.toStringTag).get, kindAt = (o) => kindOf(typeOf.call(o));
  const shadow = { has: (o) => ArrayBuffer.isView(o) && store2.has(o.buffer), delete: (o) => store2.forget(o.buffer) };
  function put(o, i2, n) {
    if (!has(n) && !shadow.has(o) || o.length > 1e4 || !(i2 >= 0 && i2 < o.length)) return;
    store2.write(o.buffer, o.byteOffset + i2 * o.BYTES_PER_ELEMENT, kindAt(o), LOW, n);
  }
  const at2 = (o, i2) => shadow.has(o) && i2 >= 0 && i2 < o.length ? store2.read(o.buffer, o.byteOffset + i2 * o.BYTES_PER_ELEMENT, kindAt(o), LOW, o[i2]) : o[i2];
  function measure(x, [first, from2, count2]) {
    const each = x.BYTES_PER_ELEMENT || 1, all3 = isPrim(first) || has(first) ? null : sizes.get(first)?.byteLength, by = (n, k) => k === 1 ? n : make("fn", n.v * k, { args: [n], f: (v) => v * k }), m = {};
    if (has(first) && typeof first.v === "number") {
      m.byteLength = by(first, each);
      if (each > 1 || ArrayBuffer.isView(x)) m.length = first;
    } else if (all3 || has(from2) || has(count2)) {
      if (has(from2)) m.byteOffset = from2;
      if (has(count2)) {
        m.length = count2;
        m.byteLength = by(count2, each);
      } else if (count2 === void 0) {
        const n = all3 && has(from2) ? op("-", all3, from2) : all3 || op("-", first.byteLength, from2);
        m.byteLength = n;
        m.length = by(n, 1 / each);
      }
    }
    sizes.set(x, m);
    return x;
  }
  function bytes(C, a) {
    const x = new C(...a.map(plain2)), from2 = a[0];
    if (Array.isArray(from2) && !shy.has(from2)) from2.forEach((n, i2) => put(x, i2, n));
    else if (shadow.has(from2)) for (let i2 = 0; i2 < x.length; i2++) put(x, i2, at2(from2, i2));
    return x;
  }
  function* walk3(o) {
    for (let i2 = 0; i2 < o.length; i2++) yield at2(o, i2);
  }
  const seeing = (self, g, seen) => typeof g !== "function" ? g : function(v, i2, l) {
    const r = invoke(g, this, [at2(self, i2), i2, l]);
    return seen ? seen(r, i2) : r;
  };
  def(TP2, "forEach findIndex findLastIndex some every", (self, a, s, f, k) => f.call(self, seeing(self, a[0], (r) => k === "forEach" ? r : !!u(r)), a[1]));
  def(TP2, "find findLast", (self, a, s, f) => {
    let hit;
    const r = f.call(self, seeing(self, a[0], (r2, i2) => {
      if (u(r2)) hit = at2(self, i2);
      return !!u(r2);
    }), a[1]);
    return u(hit) === r ? hit : r;
  });
  def(TP2, "reduce reduceRight", (self, a, s, f) => {
    let first = a.length < 2 && at2(self, f === TP2.reduce ? 0 : self.length - 1);
    if (typeof a[0] !== "function") return f.apply(self, a);
    const r = f.call(self, (t, v, i2, l) => {
      if (has(first)) t = first;
      first = null;
      return invoke(a[0], void 0, [t, at2(self, i2), i2, l]);
    }, ...a.slice(1));
    return has(first) && first.v === r ? first : r;
  });
  def(TP2, "at", (self, a, s, f) => {
    const i2 = Math.trunc(u(a[0])) || 0, r = f.call(self, i2), n = at2(self, i2 < 0 ? self.length + i2 : i2);
    return u(n) === r ? n : r;
  });
  def(TP2, "join", (self, a, s, f) => {
    const r = f.apply(self, a.map(u));
    if (!shadow.has(self)) return r;
    const n = invoke(AP3.join, Array.from(walk3(self)), a, s);
    return u(n) === r ? n : r;
  });
  def(TP2, "map", (self, a, s, f) => {
    const got2 = [], r = f.call(self, seeing(self, a[0], (x, i2) => {
      got2[i2] = x;
      return u(x);
    }), a[1]);
    got2.forEach((n, i2) => put(r, i2, n));
    return r;
  });
  def(TP2, "filter", (self, a, s, f) => {
    const got2 = [], r = f.call(self, seeing(self, a[0], (x, i2) => {
      if (u(x)) got2.push(at2(self, i2));
      return !!u(x);
    }), a[1]);
    got2.forEach((n, i2) => put(r, i2, n));
    return r;
  });
  def(TP2, "slice subarray", (self, a, s, f) => {
    const r = f.apply(self, a.map(u));
    if (shadow.has(self)) {
      const i2 = Math.trunc(u(a[0])) || 0, from2 = i2 < 0 ? Math.max(self.length + i2, 0) : i2;
      for (let j = 0; j < r.length; j++) put(r, j, at2(self, from2 + j));
    }
    return r;
  });
  def(TP2, "set", (self, a, s, f) => {
    f.apply(self, a.map(plain2));
    const from2 = a[0], off2 = Math.trunc(u(a[1])) || 0;
    if (Array.isArray(from2) && !shy.has(from2) || !isPrim(from2) && shadow.has(from2)) for (let i2 = 0; i2 < from2.length; i2++) put(self, off2 + i2, Array.isArray(from2) ? from2[i2] : at2(from2, i2));
    else shadow.delete(self);
  });
  def(TP2, "fill", (self, a, s, f) => {
    const r = f.apply(self, a.map(u)), at3 = (x, d) => x === void 0 ? d : (x = Math.trunc(u(x)) || 0) < 0 ? Math.max(self.length + x, 0) : x;
    if (has(a[0]) || shadow.has(self)) for (let i2 = at3(a[1], 0), e = Math.min(at3(a[2], self.length), self.length); i2 < e; i2++) put(self, i2, a[0]);
    return r;
  });
  def(TP2, "sort", (self, a, s, f) => {
    shadow.delete(self);
    return f.call(self, typeof a[0] === "function" ? (x, y) => u(invoke(a[0], void 0, [x, y])) : a[0]);
  });
  def(TP2, "reverse copyWithin", (self, a, s, f) => {
    shadow.delete(self);
    return f.apply(self, a.map(u));
  });
  def(TP2, "values entries", (self, a, s, f, k) => {
    const r = f.call(self), next2 = r.next;
    let i2 = 0;
    if (shadow.has(self)) Object.defineProperty(r, "next", { configurable: true, writable: true, value() {
      const x = next2.call(this), j = i2++;
      if (!x.done) {
        if (k === "values") x.value = at2(self, j);
        else x.value[1] = at2(self, j);
      }
      return x;
    } });
    return r;
  });
  def(TP2, "toLocaleString", (self, a, s, f) => local2(f.apply(self, a.map(plain2)), shadow.has(self) ? [...walk3(self)] : [], a.map(plain2)));
  def(AP3, "toLocaleString", (self, a, s, f) => Array.isArray(self) && !shy.has(self) ? local2(f.apply(plain2(self), a.map(plain2)), self, a.map(plain2)) : f.apply(u(self), a.map(plain2)));
  function local2(r, list2, a) {
    const day = (x) => x instanceof Date && !shy.has(x) && x.toLocaleString === Date.prototype.toLocaleString;
    if (!list2.some((x) => has(x) || day(x)) || list2.some((x) => !isPrim(x) && !has(x) && !day(x))) return r;
    const out = cat(list2.flatMap((x, i2) => [i2 ? "," : "", x == null ? "" : day(x) ? invoke(x.toLocaleString, x, a) : !has(x) ? x.toLocaleString(...a) : typeof x.v === "string" ? x : make("fmt", x.v.toLocaleString(...a), { num: x, f: (y) => y.toLocaleString(...a) })]));
    return out.v === r ? out : r;
  }
  byteMethods({ G, def, plain: plain2, bytes: store2, put, at: at2, invoke, letter: (n) => letterOf(n) || make("fn", String.fromCharCode(n.v), { args: [n], f: (v) => attempt5(() => String.fromCodePoint(v)), back: (t) => t.length === 1 ? t.codePointAt(0) : void 0 }), code: letterCode, op, cat });
  def(TA, "from of", (self, a, s, f, k) => {
    if (!BYTES.has(self)) return Reflect.apply(f, self, a.map(plain2));
    const list2 = k === "of" ? a : isPrim(a[0]) || has(a[0]) ? null : Array.from(it(a[0]));
    if (!list2) return Reflect.apply(f, self, a.map(plain2));
    return bytes(self, [typeof a[1] === "function" && k === "from" ? list2.map((x, i2) => invoke(a[1], u(a[2]), [x, i2])) : list2]);
  });
  if (typeof G.Buffer?.from === "function") {
    const B = G.Buffer, told = /* @__PURE__ */ new WeakMap(), whole2 = (f) => Object.is(f, void 0) || typeof f === "string";
    def(B, "from", (self, a, s, f) => {
      const p = a.map(plain2), r = f.apply(self, p);
      if (has(a[0]) && typeof p[0] === "string" && whole2(p[1]) && r.length <= 1e5) told.set(r, { n: a[0], code: p[1], was: r.toString("latin1") });
      return r;
    });
    def(B.prototype, "toString", (self, a, s, f) => {
      const p = a.map(plain2), r = f.apply(self, p), m = told.get(self);
      if (!m || p.length > 1 || !whole2(p[0]) || f.call(self, "latin1") !== m.was) return r;
      return r === m.n.v ? m.n : make("fn", r, { args: [m.n], f: (t) => attempt5(() => f.call(B.from(t, m.code), p[0])), back: (t) => B.from(t, p[0]).toString(m.code) });
    });
  }
  const formed = /* @__PURE__ */ new WeakMap(), FORMED = /* @__PURE__ */ new Set([RegExp, ...Object.getOwnPropertyNames(Intl).map((k) => Intl[k]).filter((f) => typeof f === "function" && f.prototype)]), sums = createSums(c);
  const parted = new Map(["NumberFormat", "RelativeTimeFormat", "ListFormat"].map((k) => Intl[k]?.prototype).filter((p) => p?.formatToParts).map((p) => [p.formatToParts, p.formatToParts]));
  function said(o, r, read3) {
    const m = formed.get(o);
    if (!m || !same2(attempt5(() => read3(new m.C(...fill(m.shape, now2)))), r)) return r;
    const texts3 = m.ns.map((n) => String(n.v).toLowerCase());
    return lift(r, m.ns, (val) => read3(new m.C(...fill(m.shape, val))), (x) => {
      x = x.toLowerCase();
      return !!x && texts3.some((t) => t && (t.includes(x) || x.includes(t)));
    });
  }
  function parts(f, me, a, r) {
    const s = snap(a);
    if (!s || !s.ns.length) return r;
    return r.map((p, i2) => ({ ...p, value: make("fn", p.value, { args: s.ns, f: (...vals) => attempt5(() => partOf(f.apply(me, fill(s.shape, (n) => vals[s.ns.indexOf(n)])), i2, r)), back: me instanceof Intl.NumberFormat ? (t) => numberWith(me, r, i2, t) : void 0 }) }));
  }
  const boxes = /* @__PURE__ */ new WeakMap();
  let boxed = false;
  const box = (n) => {
    const o = Object(n.v);
    boxes.set(o, n);
    boxed = true;
    return o;
  };
  const unboxed = (o) => boxed && boxes.get(o) || o;
  for (const C of [String, Number, BigInt]) def(C.prototype, "valueOf toString", (self, a, s, f, k) => {
    const n = isPrim(self) ? self : unboxed(self);
    return n instanceof N && (!a.length || k === "valueOf") ? k === "valueOf" ? n : str(n) : f.apply(u(n), a.map(plain2));
  });
  const labels = /* @__PURE__ */ new Map(), known3 = (x) => typeof x === "symbol" && labels.get(x);
  const labelled = (x, a) => {
    if (has(a[0]) && labels.size < 1e4) labels.set(x, str(a[0]));
    return x;
  };
  special.set(Symbol, (self, a, s, f) => labelled(f(...a.map(plain2)), a));
  def(Symbol, "for", (self, a, s, f) => {
    const x = f.call(Symbol, plain2(a[0]));
    return known3(x) ? x : labelled(x, a);
  });
  def(Symbol, "keyFor", (self, a, s, f) => {
    const r = f.call(Symbol, u(a[0]));
    return r === void 0 ? r : known3(u(a[0])) || r;
  });
  def(Symbol.prototype, "toString", (self, a, s, f) => {
    const r = f.call(self), n = known3(self);
    return n ? cat(["Symbol(", n, ")"]) : r;
  });
  const cutUp = /* @__PURE__ */ new WeakMap(), word = (r, n) => {
    if (n && r) {
      r.segment = slice(n, r.index, r.index + r.segment.length);
      r.input = n;
    }
    return r;
  };
  if (Intl.Segmenter) {
    const P2 = Intl.Segmenter.prototype, list2 = Object.getPrototypeOf(new Intl.Segmenter().segment("")), steps = Object.getPrototypeOf(list2[Symbol.iterator].call(new Intl.Segmenter().segment("")));
    def(P2, "segment", (self, a, s, f) => {
      const n = text(a[0]), r = f.call(self, u(n));
      if (has(n)) cutUp.set(r, n);
      return r;
    });
    def(list2, "containing", (self, a, s, f) => word(f.apply(self, a.map(plain2)), cutUp.get(self)));
    special.set(list2[Symbol.iterator], (self, a, s, f) => {
      const r = f.call(self);
      if (cutUp.has(self)) cutUp.set(r, cutUp.get(self));
      return r;
    });
    def(steps, "next", (self, a, s, f) => {
      const r = f.call(self);
      word(r.value, cutUp.get(self));
      return r;
    });
  }
  function* words3(x) {
    const n = cutUp.get(x);
    for (const r of x) yield word(r, n);
  }
  const kept = /* @__PURE__ */ new WeakMap();
  const forgets = (o) => isPrim(o) || typeof o === "function" || o.nodeType !== void 0 || o === G || Array.isArray(o) || isRecord(o) || ArrayBuffer.isView(o) || /^\[object (Map|Set|Weak\w+|Date|RegExp|Promise|Intl\.\w+|Math|JSON|Console|console)\]$/.test(Object.prototype.toString.call(o));
  function keep(o, a, k) {
    if (shy.has(o) || forgets(o)) return;
    const l = kept.get(o) || [];
    if (l.dead) return;
    const go = (x, d) => {
      if (has(x)) l.push({ k, n: x });
      else if (d && !isPrim(x) && (isRecord(x) || Array.isArray(x) && !shy.has(x))) for (const y of Object.keys(x).slice(0, 65)) {
        const p = Object.getOwnPropertyDescriptor(x, y);
        if (p && !p.get) go(p.value, d - 1);
      }
    };
    a.forEach((x) => go(x, 2));
    if (l.length > 64) {
      l.length = 0;
      l.dead = true;
    }
    if (l.length || l.dead) kept.set(o, l);
  }
  function recall(o, v, k) {
    const l = kept.get(o);
    if (!l || v === "") return v;
    const hits = l.filter((e) => typeof v === "number" ? k !== void 0 && e.n.v === v : String(e.n.v) === v);
    for (const some of [hits.filter((e) => k !== void 0 && e.k === k), hits]) {
      const ns = new Set(some.map((e) => e.n));
      if (ns.size === 1) {
        const [n] = ns;
        return typeof v === "number" ? n : str(n);
      }
      if (ns.size) return v;
    }
    return v;
  }
  function echo(r, a) {
    const ns = snap(a)?.ns || a.filter(has), found = [];
    for (const n of ns) {
      const t = String(n.v), i2 = r.indexOf(t);
      if (!t || typeof n.v !== "string" && typeof n.v !== "number" || i2 < 0 || r.indexOf(t, i2 + 1) >= 0) continue;
      if (typeof n.v === "number" ? /[\d.\-]$/.test(r.slice(0, i2)) || /^[.,]?\d/.test(r.slice(i2 + t.length)) : t.length < 2 && r !== t) continue;
      found.push([i2, i2 + t.length, n]);
    }
    found.sort((x, y) => x[0] - y[0]);
    if (!found.length || found.some((x, i2) => i2 && x[0] < found[i2 - 1][1])) return r;
    const parts2 = [];
    let from2 = 0;
    for (const [s, e, n] of found) {
      parts2.push(r.slice(from2, s), n);
      from2 = e;
    }
    return cat([...parts2, r.slice(from2)]);
  }
  function call(f, self, a) {
    if (wordy.has(f)) a = a.map(worded);
    const o = u(self), args = a.map(plain2), r = Reflect.apply(f, o, args);
    const traced = self instanceof N || args.some((x, i2) => x !== a[i2] && !(x !== x)), m = made2.get(o);
    if (f === G.eval && has(a[0])) return sums.evaluated(r, a[0]);
    if (f === Function) return sums.keep(r, a);
    if (typeof f === "function" && sums.made(f)) return sums.called(f, r, a);
    if (!isPrim(o) && formed.has(o)) {
      if (parted.has(f)) return parts(f, o, a, r);
      if ((f.name === "resolvedOptions" || f.name === "toString") && !a.length) return said(o, r, (x) => x[f.name]());
    }
    if (m) {
      const w = m.kind.writes.get(f), k = m.kind.reads.get(f);
      if (w) step2(o, w, a);
      else if (k) return ask(o, r, (x) => x[k](...args));
      return r;
    }
    if (!isPrim(o) && kept.has(o) && typeof r === "string") {
      const n = recall(o, r);
      if (has(n)) return n;
    }
    if (!traced) return r;
    if (bound.has(f) && has(a[0]) && (typeof a[0].v === "number" || typeof a[0].v === "bigint")) return make("fmt", r, { num: a[0], f: (x) => bound.get(f).format(x) });
    const p = pure2.get(f);
    if (p) return again2(f, self, a, r, p);
    if (typeof r === "string") return echo(r, a);
    keep(o, a);
    if (r !== o && !isPrim(r)) keep(r, a);
    return r;
  }
  function build(C, a) {
    if (C === Proxy) return proxy(...a);
    if (C === G.URL) a = a.map(worded);
    if (kinds.has(C)) return begin2(C, new C(...a.map(plain2)), a);
    if (BYTES.has(C)) return measure(bytes(C, a), a);
    if (C === G.ArrayBuffer || C === G.SharedArrayBuffer || C === G.DataView) {
      const x2 = measure(new C(...a.map(plain2)), a);
      if (C !== G.DataView) keep(x2, a.slice(1));
      return x2;
    }
    if (C === Function) return sums.keep(new C(...a.map(plain2)), a);
    if ((C === String || C === Number || C === Object) && has(a[0])) {
      const n = C === String ? str(a[0]) : C === Number ? num(a[0]) : a[0];
      return typeof n.v === "bigint" && C === Number ? new C(n.v) : box(n);
    }
    if (FORMED.has(C)) {
      const x2 = new C(...a.map(plain2)), s = snap(a);
      if (s?.ns.length) formed.set(x2, { C, ...s });
      return x2;
    }
    if (errors.has(C)) a = a.map((y, i2) => i2 ? y : worded(y));
    if (C === G.WeakRef) return new C(...a);
    const x = new C(...a.map((y, i2) => i2 && isRecord(y) && "cause" in y ? y : i2 === 1 && C === G.CustomEvent && isRecord(y) && "detail" in y ? { ...deep(y), detail: y.detail } : plain2(y)));
    if (x?.nodeType) {
      const t = x.nodeType === 3 ? x : x.firstChild;
      if (t?.nodeType === 3 && a.length && has(a[0]) && t.data === String(a[0].v)) record("new", { kind: "text", el: t }, str(a[0]));
    } else keep(x, a);
    return x;
  }
  const errors = /* @__PURE__ */ new Set([Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError]);
  for (const C of errors) special.set(C, (self, a) => build(C, a));
  const YES = /* @__PURE__ */ new Set(["has", "set", "deleteProperty", "defineProperty", "isExtensible", "preventExtensions"]);
  let asked = false;
  const lineage = (go) => {
    asked = anyShy;
    try {
      return go();
    } finally {
      asked = false;
    }
  };
  for (const o of [Object, Reflect]) def(o, "getPrototypeOf", (self, a, s, f) => {
    const x = u(a[0]);
    return lineage(() => f(x));
  });
  function guard(target, handler) {
    return new Proxy({}, { get(_, name) {
      if (name === "getPrototypeOf") {
        if (!asked) return void 0;
        asked = false;
      }
      const f = handler[name];
      if (f == null && typeof target === "function" && !ours(target)) {
        if (name === "apply") return (t, self, a) => invoke(t, self, a);
        if (name === "construct") return (t, a) => c.rt.new(t, a);
      }
      if (typeof f !== "function") return f;
      return (...a) => {
        const r = invoke(f, handler, a);
        return YES.has(name) ? !!u(r) : name === "ownKeys" ? deep(r) : name === "getOwnPropertyDescriptor" && r ? Object.fromEntries(Object.entries(r).map(([k, v]) => [k, k === "value" ? v : u(v)])) : r;
      };
    } });
  }
  function hide(p, target) {
    anyShy = true;
    shy.add(p);
    front(p, target);
    if (typeof target === "function") mine.set(p, true);
    return p;
  }
  function proxy(target, handler) {
    return isPrim(target) || isPrim(handler) ? new Proxy(u(target), u(handler)) : hide(new Proxy(target, guard(target, handler)), target);
  }
  def(Proxy, "revocable", (self, [target, handler], s, f) => {
    if (isPrim(target) || isPrim(handler)) return f.call(self, target, handler);
    const r = f.call(self, target, guard(target, handler));
    hide(r.proxy, target);
    return r;
  });
  function odd2(o) {
    if (!anyShy || isPrim(o)) return false;
    for (; o; o = Object.getPrototypeOf(o)) if (shy.has(o)) return true;
    return false;
  }
  const inside5 = (n) => (n.localName === "template" && n.content || n).childNodes;
  const order = (nodes) => {
    const out = [], stack = [...nodes].reverse();
    while (stack.length) {
      const n = stack.pop();
      out.push(n);
      stack.push(...[...inside5(n)].reverse());
    }
    return out;
  };
  function added(el, where, go) {
    const out = where === "beforebegin" || where === "afterend", p = out ? el.parentNode : el, l = where === "beforebegin" ? el.previousSibling : where === "afterend" ? el : where === "beforeend" ? el.lastChild : null, r = where === "beforebegin" ? el : where === "afterend" ? el.nextSibling : where === "afterbegin" ? el.firstChild : null;
    go();
    const got2 = [];
    for (let x = l ? l.nextSibling : p?.firstChild; x && x !== r; x = x.nextSibling) got2.push(x);
    return got2;
  }
  function copied(from2, to, site2) {
    if (!outputs.size && !blind.size) return to;
    const a = order([from2]), b = order([to]);
    if (a.length !== b.length) return to;
    a.forEach((x, i2) => {
      for (const key of [...written5.get(x)?.values() || []]) {
        const o = outputs.get(key) || blind.get(key);
        if (o) record(site2, { kind: o.kind, el: b[i2], ...o.name === void 0 ? {} : { name: o.name } }, o.blind ? o.value : o.node);
      }
    });
    return to;
  }
  if (G.Element) {
    const E = G.Element.prototype;
    def(E, "insertAdjacentHTML", (self, a, s, f) => {
      const h = text(a[1]), w = u(a[0]);
      html(added(self, String(w).toLowerCase(), () => f.call(self, w, u(h))), h, s);
    });
    def(E, "insertAdjacentText", (self, a, s, f) => {
      const h = text(a[1]), w = u(a[0]);
      for (const t of added(self, String(w).toLowerCase(), () => f.call(self, w, u(h)))) record(s, { kind: "text", el: t }, h);
    });
    def(E, "setHTMLUnsafe setHTML", (self, a, s, f) => {
      const h = text(a[0]);
      f.call(self, u(h), ...a.slice(1).map(plain2));
      html(inside5(self), h, s);
    });
    def(E, "getAttribute", (self, a, s, f) => {
      const r = f.call(self, u(a[0]));
      return typeof r === "string" ? back(self, "attr " + u(a[0]), r) : r;
    });
    def(G.Range?.prototype, "createContextualFragment", (self, a, s, f) => {
      const h = text(a[0]), r = f.call(self, u(h));
      html(r.childNodes, h, s);
      return r;
    });
    def(G.DOMParser?.prototype, "parseFromString", (self, a, s, f) => {
      const h = text(a[0]), r = f.call(self, u(h), u(a[1]));
      html(r.childNodes, h, s);
      return r;
    });
    def(G.Node.prototype, "cloneNode", (self, a, s, f) => {
      const r = f.call(self, !!u(a[0]));
      return u(a[0]) ? copied(self, r, s) : r;
    });
    def(G.Document.prototype, "importNode", (self, a, s, f) => {
      const r = f.call(self, a[0], !!u(a[1]));
      return u(a[1]) ? copied(a[0], r, s) : r;
    });
  }
  function back(el, slot, v) {
    const n = outputs.get(written5.get(el)?.get(slot))?.node;
    if (!n) return v;
    return n.v === v ? n : typeof v === "number" && n.t === "fmt" && n.plain && n.num.v === v ? n.num : v;
  }
  const kebab = (k) => k.replace(/[A-Z]/g, (c2) => "-" + c2.toLowerCase());
  function got(o, k, v) {
    const t = typeof v;
    if (t === "function") {
      if (k === "format" && Intl.NumberFormat.prototype.isPrototypeOf(o)) bound.set(v, o);
      return v;
    }
    if (t === "object") {
      const m2 = k === "searchParams" && made2.get(o);
      if (m2 && !made2.has(v)) made2.set(v, { root: m2.root, path: [...m2.path, k], kind: kinds.get(G.URLSearchParams) });
      return v;
    }
    if (k === "description" && typeof o === "symbol") return known3(o) || v;
    if (t !== "string" && t !== "number" && t !== "bigint" || isPrim(o)) return v;
    if (t === "number" && typeof k === "string") {
      const n = sizes.get(o)?.[k];
      if (n && n.v === v) return n;
    }
    if (t === "string" && formed.has(o)) return said(o, v, (x) => x[k]);
    if (shadow.has(o)) return typeof k === "number" || /^\d+$/.test(String(k)) ? at2(o, +k) : v;
    if (typeof k !== "string") return v;
    const m = made2.get(o);
    if (m) return t === "string" && m.kind.reads.size ? ask(o, v, (x) => x[k]) : v;
    if (outputs.size) {
      const el = owner2.get(o);
      if (el) return back(el, "style " + kebab(k), v);
      if (written5.has(o)) return back(o, /^(data|nodeValue|innerText)$/.test(k) ? "text " : "attr " + k, v);
    }
    return recall(o, v, k);
  }
  const bound = /* @__PURE__ */ new WeakMap();
  function put2(o, k, v) {
    if (made2.has(o)) step2(o, k, [v], true);
    else if (ArrayBuffer.isView(o)) {
      if (typeof k === "number" || /^\d+$/.test(String(k))) put(o, +k, v);
    } else if (has(v) && typeof k === "string" && !forgets(o)) keep(o, [v], k);
  }
  const it = (x) => isPrim(x) ? x : boxed && boxes.has(x) ? boxes.get(x) : made2.has(x) && kinds.get(G.URLSearchParams) === made2.get(x).kind ? pairs(x) : shadow.has(x) ? walk3(x) : cutUp.has(x) ? words3(x) : x;
  const pieces2 = /* @__PURE__ */ new Map();
  function strings(ids, raws) {
    let s = pieces2.get(ids[0]);
    if (s) return s;
    const list2 = (cooked, raw) => {
      const l = [...cooked];
      Object.defineProperty(l, "raw", { value: Object.freeze([...raw]) });
      return Object.freeze(l);
    };
    const ns = ids.map((id2) => {
      const n = c.rt.L(id2);
      return typeof n.v === "string" ? n : void 0;
    });
    s = list2(ns, raws.map((r, i2) => ns[i2]?.v === r ? ns[i2] : r));
    const p = list2(ns.map(u), raws);
    twins.set(s, p);
    twins.set(s.raw, p.raw);
    pieces2.set(ids[0], s);
    return s;
  }
  return {
    evaluated: sums.evaluated,
    call,
    build,
    box,
    unboxed,
    odd: odd2,
    lineage,
    got,
    it,
    strings,
    added,
    order,
    inside: inside5,
    set: put2,
    rebuilds: (o) => made2.has(o),
    /** A class of the program's own called super(...) on a built-in error. */
    built(x, a) {
      if (x instanceof Error) keep(x, a);
      return x;
    },
    /** Methods of text that change it as a whole. */
    word: (o, k, a, r) => {
      const p = pure2.get(SP3[k]);
      return p && typeof r === "string" ? again2(SP3[k], o, a, r, p) : void 0;
    }
  };
}

// src/names.js
var id = (x) => x;
var bare = (n) => {
  while (n.t === "key") n = n.src;
  return n;
};
var own3 = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function spot2(n) {
  if (n.spot !== void 0) return n.spot;
  let s = null, x;
  if (n.t === "lit") s = String(n.id);
  else if (n.t === "key") s = spot2(n.src);
  else if (n.t === "fmt") s = n.plain && bare(n.num).t === "lit" ? spot2(n.num) : null;
  else if (n.t === "sub") s = (x = spot2(n.src)) && `${x}[${n.s}-${n.e}]`;
  else if (n.t === "case") s = (x = spot2(n.src)) && `${n.v}(${x})`;
  else if (n.t === "cat") {
    const p = flat(n);
    if (p.length <= 8 && p.some((q) => q.t !== "k")) {
      x = p.map((q) => q.t === "k" ? JSON.stringify(q.v) : spot2(q));
      if (x.every(Boolean)) s = x.join("+");
    }
  }
  return n.spot = s;
}
function createNames(lits, L) {
  const fronts = /* @__PURE__ */ new WeakMap(), at2 = /* @__PURE__ */ new WeakMap(), iters = /* @__PURE__ */ new WeakMap(), tables = [], rings = /* @__PURE__ */ new Map();
  const find2 = (r, k) => r.own?.get(k) ?? r.lit?.get(k);
  const isBag = (o) => o instanceof Map || o instanceof Set;
  const ring = (s, n) => {
    let r = rings.get(s);
    if (!r) rings.set(s, r = /* @__PURE__ */ new Map([[s, n]]));
    return r;
  };
  function join(a, b) {
    const x = spot2(a), y = spot2(b);
    if (!x || !y || x === y) return;
    let p = ring(x, a), q = ring(y, b);
    if (p === q) return;
    if (p.size < q.size) [p, q] = [q, p];
    for (const [s, n] of q) {
      p.set(s, n);
      rings.set(s, p);
    }
  }
  const usable = (k) => k instanceof N && (typeof k.v === "string" || typeof k.v === "number");
  function keep(o, k) {
    if (!usable(k) || o === null || typeof o !== "object" && typeof o !== "function" || Array.isArray(o) || ArrayBuffer.isView(o)) return;
    k = bare(k);
    if (!isBag(o)) k = str(k);
    let r = at2.get(o);
    if (!r) at2.set(o, r = { own: null, lit: null });
    const old = find2(r, k.v);
    if (old) join(old, k);
    else (r.own ||= /* @__PURE__ */ new Map()).set(k.v, k);
  }
  function see(o, k) {
    if (!usable(k) || typeof k.v === "number" && Array.isArray(o)) return;
    const r = at2.get(o), old = r && find2(r, isBag(o) ? k.v : String(k.v));
    if (old && old !== k) join(old, bare(k));
  }
  function gone(o, k) {
    const v = u(k), r = at2.get(o);
    if (r) {
      if (r.lit) {
        r.own = new Map([...r.lit, ...r.own || []]);
        r.lit = null;
      }
      r.own?.delete(isBag(o) || typeof v === "symbol" ? v : String(v));
    }
    return v;
  }
  function name(o, k) {
    while (fronts.has(o)) o = fronts.get(o);
    const r = at2.get(o), n = r && find2(r, k);
    return n && Object.is(n.v, k) ? Object.assign(new N("key", k), { src: n, f: id, of: o, kin }) : k;
  }
  const kin = (n) => {
    const r = rings.get(spot2(n));
    return r ? [...r].filter(([s]) => s !== spot2(n)).map(([, m]) => m) : [];
  };
  function copy2(from2, to) {
    const r = at2.get(from2);
    if (r) {
      for (const m of [r.lit, r.own]) if (m) {
        for (const [k, n] of m) if (isBag(to) ? to.has(k) : own3(to, k)) keep(to, n);
      }
    }
  }
  function made2(o, ids, more) {
    let t = null;
    if (ids.length) t = tables[ids[0]] ||= ids.reduce((m, i2) => {
      const n = L(i2), old = m.get(n.v);
      if (old) join(old, n);
      else m.set(n.v, n);
      return m;
    }, /* @__PURE__ */ new Map());
    at2.set(o, { own: null, lit: t });
    for (const x of more) if (x instanceof N) keep(o, x);
    else if (x !== null && typeof x === "object") copy2(x, o);
    return o;
  }
  const fix = ({ o, pair }, v) => {
    if (!pair) return name(o, v);
    v[0] = name(o, v[0]);
    if (pair === 2) v[1] = name(o, v[1]);
    return v;
  };
  const walk3 = (i2, r) => ({ next() {
    const s = i2.next();
    return s.done ? s : { done: false, value: fix(r, s.value) };
  }, [Symbol.iterator]() {
    return this;
  } });
  const MP = Map.prototype, SP3 = Set.prototype, mapIt = MP.entries, setIt = SP3.values;
  function it(x) {
    if (x === null || typeof x !== "object" || Array.isArray(x) || x instanceof N) return x;
    const r = iters.get(x);
    if (r) return walk3(x, r);
    if (!at2.has(x)) return x;
    if (x instanceof Map && x[Symbol.iterator] === mapIt) return walk3(mapIt.call(x), { o: x, pair: 1 });
    if (x instanceof Set && x[Symbol.iterator] === setIt) return walk3(setIt.call(x), { o: x, pair: 0 });
    return x;
  }
  const tap = (x, f) => x == null ? x : (function* () {
    for (const e of it(x)) yield f(e);
  })();
  const pairs = (x, keys) => tap(x, (e) => {
    if (e === null || typeof e !== "object" || e instanceof N) return u(e);
    const k = e[0];
    keys.push(k);
    return [u(k), e[1]];
  });
  const newMap = (x) => {
    const keys = [], m = new Map(pairs(x, keys));
    keys.forEach((k) => keep(m, k));
    return m;
  };
  const newSet = (x) => {
    const keys = [], s = new Set(tap(x, (k) => (keys.push(k), u(k))));
    keys.forEach((k) => keep(s, k));
    return s;
  };
  const bare2 = (P2, a) => {
    const keys = [], x = a[0];
    return Object.assign([x == null ? x : P2 === Map ? pairs(x, keys) : tap(x, (k) => (keys.push(k), u(k)))], { names: keys });
  };
  const gave = (o, a) => {
    a.names.forEach((k) => keep(o, k));
    return o;
  };
  function builtins(special, cb) {
    const after = (o, names4, g) => {
      for (const k of names4.split(" ")) {
        const f = o?.[k], old = special.get(f) || ((self, a) => f.apply(self, a.map(u)));
        if (f) special.set(f, (self, a, s) => g(old(self, a, s, f), self, a));
      }
    };
    const list2 = (r, self, [o]) => r.map((k) => name(u(o), k));
    after(Object, "keys getOwnPropertyNames", list2);
    after(Reflect, "ownKeys", list2);
    after(Object, "entries", (r, self, [o]) => {
      for (const e of r) e[0] = name(u(o), e[0]);
      return r;
    });
    after(Object, "hasOwn", (r, self, a) => (see(u(a[0]), a[1]), r));
    after(Reflect, "has get", (r, self, a) => (see(u(a[0]), a[1]), r));
    after(Object.prototype, "hasOwnProperty", (r, self, a) => (see(self, a[0]), r));
    special.set(Object.fromEntries, (self, a) => {
      const keys = [], o = Object.fromEntries(pairs(a[0], keys));
      keys.forEach((k) => keep(o, k));
      return o;
    });
    for (const C of [Object, Map]) if (C.groupBy) special.set(C.groupBy, (self, a) => {
      const keys = [], f = cb(a[1]), r = C.groupBy(it(a[0]), typeof f !== "function" ? f : (x, i2) => {
        const k = f(x, i2);
        keys.push(k);
        return u(k);
      });
      keys.forEach((k) => keep(r, k));
      return r;
    });
    after(MP, "get has", (r, self, a) => (see(self, a[0]), r));
    after(SP3, "has", (r, self, a) => (see(self, a[0]), r));
    after(MP, "set", (r, self, a) => (keep(self, a[0]), r));
    after(SP3, "add", (r, self, a) => (keep(self, a[0]), r));
    for (const P2 of [MP, SP3]) {
      after(P2, "delete", (r, self, a) => (gone(self, a[0]), r));
      after(P2, "clear", (r, self) => (at2.delete(self), r));
      const each = P2.forEach;
      special.set(each, (self, a) => {
        const f = cb(a[0]);
        return each.call(self, typeof f !== "function" ? f : function(v, k, m) {
          k = name(m, k);
          return f.call(this, P2 === SP3 ? k : v, k, m);
        }, a[1]);
      });
    }
    after(SP3, "union intersection difference symmetricDifference", (r, self, a) => (copy2(self, r), copy2(a[0], r), r));
    for (const [P2, k, pair] of [[MP, "keys", 0], [MP, "entries", 1], [SP3, "values", 0], [SP3, "entries", 2]]) after(P2, k, (r, self) => (iters.set(r, { o: self, pair }), r));
    for (const C of [Map, Set]) after(Object.getPrototypeOf(new C().values()), "next", (r, self) => {
      const x = iters.get(self);
      if (x && !r.done) r.value = fix(x, r.value);
      return r;
    });
  }
  const front = (proxy, target) => {
    fronts.set(proxy, target);
  };
  return { front, bare: bare2, gave, keep, see, gone, name, made: made2, it, newMap, newSet, builtins };
}
function keysFrom(root3, leaf) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3], out = [];
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen.has(n)) continue;
    seen.add(n);
    if (n.t === "key" && spot2(n) && spot2(n) === spot2(leaf)) out.push(n);
    stack.push(...n.args || n.parts || [n.num, n.str, n.src]);
  }
  return out;
}
function together(key, text, first, lits) {
  const all3 = [first];
  for (const m of key.kin(key.src)) {
    const n = m.t === "fmt" ? bare(m.num) : m;
    if (typeof n.v === "number") {
      if (n.t !== "lit" || String(+text) !== text) return null;
      all3.push({ id: n.id, to: +text });
      continue;
    }
    const g = textGoals(n, text).find((g2) => g2.lit);
    if (!g) return null;
    all3.push({ id: g.lit.id, at: g.at, to: g.text });
  }
  if (all3.length > 1 && all3.some((c) => typeof c.to === "number" && /^(loop|seed|formula)$/.test(lits[c.id].role))) return null;
  const by = /* @__PURE__ */ new Map(), out = /* @__PURE__ */ new Map();
  for (const c of all3) {
    if (!by.has(c.id)) by.set(c.id, []);
    by.get(c.id).push(c);
  }
  for (const [i2, cs] of by) {
    const was = lits[i2].value;
    if (typeof was === "number" || cs.length === 1) {
      if (cs.some((c) => c.to !== cs[0].to)) return null;
      out.set(i2, cs[0].to);
      continue;
    }
    const cuts3 = cs.map((c) => c.at || ((d) => [d.s, d.e, d.mid])(diff(was, c.to))).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let now2 = "", end = 0, last2 = null;
    for (const [s, e, mid] of cuts3) {
      if (last2 && last2[0] === s && last2[1] === e) {
        if (last2[2] !== mid) return null;
        continue;
      }
      if (s < end) return null;
      now2 += was.slice(end, s) + mid;
      end = e;
      last2 = [s, e, mid];
    }
    out.set(i2, now2 + was.slice(end));
  }
  return out;
}
var writeName = (text, lit, quote2) => text === "__proto__" ? null : (lit.raw[0] !== '"' && lit.raw[0] !== "'" && (/^[\p{ID_Start}$_][\p{ID_Continue}$\u200c\u200d]*$/u.test(text) || /^(0|[1-9]\d{0,14})$/.test(text)) ? text : quote2(text)) + (lit.short ? ": " + lit.raw : "");
function written3(p, names4, changed) {
  const out = p.lits.filter((l) => names4.includes(String(l.value)) && !changed.has(l.id)).map((l) => ({ start: l.start, end: l.end, name: String(l.value) }));
  (function walk3(n) {
    if (n.type === "MemberExpression" && !n.computed && names4.includes(n.property.name)) out.push({ start: n.start, end: n.end, name: n.property.name });
    if (n.type === "ObjectPattern") {
      for (const q of n.properties) if (q.key && !q.computed && names4.includes(String(q.key.name ?? q.key.value))) out.push({ start: q.start, end: q.end, name: String(q.key.name ?? q.key.value) });
    }
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(p.ast);
  return out;
}
function taken(key, text) {
  const o = key.of;
  try {
    return o instanceof Map || o instanceof Set ? o.has(typeof key.v === "number" ? +text : text) : own3(o, text);
  } catch {
    return true;
  }
}
function onlyRenamed(before2, after, from2, to) {
  const left2 = [], right = [], site2 = (k) => k.split(":")[0];
  for (const [k, v] of before2) if (after.get(k) !== v) left2.push(site2(k) + " " + v.replaceAll(from2, () => to));
  for (const [k, v] of after) if (before2.get(k) !== v) right.push(site2(k) + " " + v);
  return left2.sort().join("\n") === right.sort().join("\n");
}

// src/inline.js
var HANDLER = /\bon[a-z]{3,}\b/;
var names2 = (p) => p.type === "Identifier" ? [p.name] : p.type === "ObjectPattern" ? p.properties.flatMap((q) => names2(q.value || q.argument)) : p.type === "ArrayPattern" ? p.elements.filter(Boolean).flatMap(names2) : p.type === "AssignmentPattern" ? names2(p.left) : p.type === "RestElement" ? names2(p.argument) : [];
function lend(ast, texts3, call) {
  if (!texts3.some((t) => HANDLER.test(t))) return "";
  const said = new Set(texts3.flatMap((t) => String(t).match(/[\w$]+/g) || [])), out = [];
  for (const s of ast.body) {
    const list2 = s.type === "FunctionDeclaration" ? [s.id.name] : s.type === "ClassDeclaration" ? [s.id.name] : s.type === "VariableDeclaration" ? s.declarations.flatMap((d) => names2(d.id)) : [];
    for (const k of list2) if (said.has(k)) out.push(`${k}:[${s.type === "FunctionDeclaration"},()=>${k}${s.kind === "const" ? "" : `,__v=>{${k}=__v}`}]`);
  }
  return out.length ? `${call}({${out.join(",")}});` : "";
}
function borrow(G, given2) {
  const back = [];
  for (const [k, [isFunction, get, set]] of Object.entries(given2)) {
    const was = Object.getOwnPropertyDescriptor(G, k);
    if (was && (!isFunction || !was.configurable)) continue;
    const plain2 = /* @__PURE__ */ new WeakMap(), out = (v) => {
      if (typeof v !== "function" || /^class\b/.test(rawText(v))) return u(v);
      if (!plain2.has(v)) plain2.set(v, standFor(function(...a) {
        return u(Reflect.apply(v, this, a));
      }, v));
      return plain2.get(v);
    };
    try {
      Object.defineProperty(G, k, { configurable: true, enumerable: false, get: () => out(get()), set: (v) => {
        if (set) set(v);
        else throw new TypeError("Assignment to constant variable.");
      } });
    } catch {
      continue;
    }
    back.push(() => {
      if (was) Object.defineProperty(G, k, was);
      else delete G[k];
    });
  }
  return () => {
    while (back.length) back.pop()();
  };
}

// src/writing.js
function writer(root3) {
  const doc = root3.ownerDocument, real2 = /* @__PURE__ */ new Map();
  let side = null, watch2 = null;
  const inner = (x) => x.localName === "template" && x.content || x;
  const copy2 = (x) => {
    if (x.localName !== "script") return doc.importNode(x, false);
    const d = doc.createElement("div");
    d.innerHTML = "<script><\/script>";
    const s = d.firstChild;
    for (const a of x.attributes) s.setAttribute(a.name, a.value);
    s.remove();
    return s;
  };
  function place3(p) {
    const to = p === side.body ? root3 : real2.get(p) && inner(real2.get(p).node);
    if (!to) return;
    let last2 = null;
    for (const c of inner(p).childNodes) {
      let r = real2.get(c);
      if (!r) {
        real2.set(c, r = { node: copy2(c), data: c.data });
        const next2 = last2?.parentNode === to ? last2.nextSibling : c.nextSibling && real2.get(c.nextSibling)?.node;
        to.insertBefore(r.node, next2?.parentNode === to ? next2 : null);
        if (c.localName === "template") watch2.observe(c.content, { childList: true, characterData: true, subtree: true });
        place3(c);
      }
      last2 = r.node;
    }
  }
  function begin2() {
    side = doc.implementation.createHTMLDocument("");
    side.open();
    side.write("<!DOCTYPE html><html><head></head><body>");
    watch2 = new (doc.defaultView || globalThis).MutationObserver(() => {
    });
    watch2.observe(side.body, { childList: true, characterData: true, subtree: true });
  }
  return {
    write(text) {
      if (!side) begin2();
      side.write(text);
      for (const m of watch2.takeRecords()) {
        if (m.type === "characterData") {
          const r = real2.get(m.target);
          if (r && m.target.data !== r.data) {
            r.node.appendData(m.target.data.slice(r.data.length));
            r.data = m.target.data;
          }
          continue;
        }
        for (const n of m.removedNodes) {
          const r = real2.get(n);
          if (r && n.parentNode !== m.target) {
            r.node.remove();
            real2.delete(n);
          }
        }
        place3(m.target);
      }
    },
    nodes: () => side ? [...side.body.childNodes] : [],
    made: (x) => real2.get(x)?.node
  };
}
function writes(doc, root3) {
  const w = writer(root3), own4 = { write: (...a) => w.write(a.join("")), writeln: (...a) => w.write(a.join("") + "\n"), open: () => doc, close: () => {
  } };
  own4.write.root = root3;
  for (const k of Object.keys(own4)) Object.defineProperty(doc, k, { configurable: true, writable: true, value: own4[k] });
  return () => {
    for (const k of Object.keys(own4)) delete doc[k];
  };
}

// src/direct.js
var EVAL = globalThis.eval;
var SPREADS = (() => {
  try {
    return new Function('var a = 1; return eval(...["typeof a"])')() === "number";
  } catch {
    return false;
  }
})();
var SUM = /^[\d\s.+*/%()<>=!&|^~?:,-]*$/;
function strictly(text) {
  try {
    for (const t of tokenizer2(text, { ecmaVersion: "latest" })) {
      if (t.type.label === "string") {
        if (text.slice(t.start + 1, t.end - 1) === "use strict") return true;
      } else if (t.type.label !== ";") return false;
    }
  } catch {
  }
  return false;
}
function createEval({ opts, stop, look: look3, count: count2, compile: compile2, call, evaluated }) {
  const { sites, name: T } = opts, known3 = /* @__PURE__ */ new Map(), homes4 = [];
  let temps = opts.temps ?? 0, next2 = null;
  const ours = T && new RegExp(`(?<![\\w$])${T}([a-z]?\\d*)(?![\\w$])`);
  function made2(text, s) {
    if (SUM.test(text)) return text;
    const key = s + "\n" + text;
    let code2 = known3.get(key);
    if (code2 !== void 0) return code2;
    look3();
    if (ours.test(text)) stop(new Error(`Stopped: the text given to eval uses the name ${ours.exec(text)[0]}, which Backwrite needs for itself.`));
    const { strict, parent, spread: spread3, text: at2, ...where } = sites[s];
    let c = null;
    try {
      c = compile2(text, { name: T, strict, parent, from: temps, sites, call: where, at: s, tells: !!opts.carries });
    } catch (e) {
      if (!(e instanceof SyntaxError)) throw e;
    }
    if (c) {
      temps = c.temps;
      code2 = c.code;
      if (code2.includes("/*backwrite*/")) homes4.push(c.home);
    } else code2 = (strictly(text) ? '"use strict";' : "") + `${T}.odd();` + text.replace(/^#!/, "//");
    if (known3.size > 500) known3.clear();
    known3.set(key, code2);
    return code2;
  }
  return {
    ask(f, a, s) {
      count2();
      const text = u(a[0]);
      if (f === EVAL && typeof text === "string" && !(sites[s].spread && !SPREADS)) {
        next2 = { text: a[0], s, code: made2(text, s) };
        return true;
      }
      next2 = () => f === EVAL && typeof text !== "string" ? a[0] : call(f, a, s);
      return false;
    },
    now: () => next2,
    code: () => next2.code,
    other: () => next2(),
    did(h, r) {
      if (r instanceof N && !opts.carries) return r;
      const v = evaluated(u(r), h.text);
      return v instanceof N ? v : r;
    },
    odd: () => stop(new Error("Stopped: a text given to eval is written in a way that Backwrite cannot read yet."))
  };
}

// src/runtime.js
var N = class _N {
  constructor(t, v) {
    this.t = t;
    this.v = v;
    this.d = 0;
  }
  valueOf() {
    return this.v;
  }
  toString() {
    return String(this.v);
  }
  toJSON() {
    return _N.hold ? _N.hold(this) : this.v;
  }
  [Symbol.toPrimitive]() {
    return this.v;
  }
  get length() {
    return typeof this.v === "string" ? this.v.length : void 0;
  }
  [Symbol.iterator]() {
    if (typeof this.v !== "string") throw new TypeError(this.v + " is not iterable");
    return chars(this)[Symbol.iterator]();
  }
};
var chars = (x) => {
  let at2 = 0;
  if (x.t === "fmt" && isBig(x.num.v) && x.v.length > 40) return Array.from(x.v);
  return Array.from(x.v, (c) => slice(x, at2, at2 += c.length));
};
var u = (x) => typeof x === "object" && x instanceof N ? x.v : x;
var most = (list2) => {
  let d = 0;
  for (const x of list2) if (x instanceof N && x.d > d) d = x.d;
  return d;
};
var mk = (t, v, props) => {
  const n = Object.assign(new N(t, v), props);
  if (props) n.d = props.args ? most(props.args) + 1 : props.parts ? most(props.parts) : (props.num || props.str || props.src)?.d || 0;
  return n;
};
var K = (v) => new N("k", v);
var given = (v) => {
  const n = K(v);
  n.given = true;
  return n;
};
var sum2 = (x) => x instanceof N && typeof x.v === "number";
var plainly = (x) => typeof x === "boolean" || x === null;
var USED = /^(click|dblclick|auxclick|contextmenu|input|change|submit|reset|focus|blur|key|pointer|mouse|touch|drag|drop|wheel|paste)/;
var isObj = (x) => x !== null && (typeof x === "object" || typeof x === "function") && !(x instanceof N);
var wraps = /* @__PURE__ */ new WeakSet();
var wrap = (x) => x instanceof N ? x : K(x);
var OWN = { replace: Symbol.replace, replaceAll: Symbol.replace, split: Symbol.split, match: Symbol.match, matchAll: Symbol.matchAll, search: Symbol.search };
var OPS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "%": (a, b) => a % b,
  "**": (a, b) => a ** b,
  "|": (a, b) => a | b,
  "&": (a, b) => a & b,
  "^": (a, b) => a ^ b,
  "<<": (a, b) => a << b,
  ">>": (a, b) => a >> b,
  ">>>": (a, b) => a >>> b,
  neg: (a) => -a,
  "~": (a) => ~a,
  max: Math.max,
  min: Math.min
};
var COMPARE = {
  "==": (a, b) => a == b,
  "!=": (a, b) => a != b,
  "===": (a, b) => a === b,
  "!==": (a, b) => a !== b,
  "<": (a, b) => a < b,
  ">": (a, b) => a > b,
  "<=": (a, b) => a <= b,
  ">=": (a, b) => a >= b,
  in: (a, b) => a in b,
  instanceof: (a, b) => a instanceof b
};
for (const k of ["abs", "round", "floor", "ceil", "trunc", "sqrt", "cbrt", "exp", "expm1", "log", "log2", "log10", "log1p", "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "sinh", "cosh", "tanh", "asinh", "acosh", "atanh", "hypot", "sign", "fround", "clz32", "imul"]) OPS[k] = Math[k];
Object.assign(OPS, dateOps(), bigOps());
function Step(op2, v, a, b, d) {
  this.v = v;
  this.d = d;
  this.op = op2;
  this.a = a;
  this.b = b;
}
function Count(op2, v, a, b, d) {
  this.v = v;
  this.d = d;
  this.op = op2;
  this.a = a;
  this.b = b;
}
var NONE = {};
Step.prototype = Object.create(N.prototype, {
  t: { value: "op", writable: true },
  list: { value: null, writable: true },
  args: { get() {
    return this.list === null ? this.list = this.b === NONE ? [wrap(this.a)] : [wrap(this.a), wrap(this.b)] : this.list;
  }, set(l) {
    this.list = l;
  } }
});
Count.prototype = Object.create(Step.prototype, { by: { get() {
  return this.b;
} } });
var lost = (v) => {
  const n = new N("k", v);
  n.d = LOST;
  return n;
};
function step(name, v, a, b, counts) {
  count();
  const x = a instanceof N ? a.d : 0, y = b instanceof N ? b.d : 0, d = (x > y ? x : y) + 1;
  return d > trail.deep ? lost(v) : counts ? new Count(name, v, a, b, d) : new Step(name, v, a, b, d);
}
var op = (name, ...args) => {
  const [a, b] = args;
  if (args.length === 1) return a instanceof N ? step(name, OPS[name](a.v), a, NONE) : OPS[name](a);
  if (args.length === 2) return a instanceof N || b instanceof N ? step(name, OPS[name](u(a), u(b)), a, b) : OPS[name](a, b);
  if (!args.some((a2) => a2 instanceof N)) return OPS[name](...args);
  const n = mk("op", OPS[name](...args.map(u)), { op: name, args: args.map(wrap) });
  count();
  return n.d > trail.deep ? lost(n.v) : n;
};
var fmt = (num2, f, plain2) => {
  const n = new N("fmt", f(num2.v));
  n.d = num2.d;
  n.num = num2;
  n.f = f;
  n.plain = !!plain2;
  return n;
};
var joined2 = (v, parts) => {
  const n = new N("cat", v);
  n.d = most(parts);
  n.parts = parts;
  return n;
};
var cut = (v, src, s, e) => {
  const n = new N("sub", v);
  n.d = src.d;
  n.src = src;
  n.s = s;
  n.e = e;
  return n;
};
var str = (x) => !(x instanceof N) ? x : typeof x.v === "number" || isBig(x.v) ? fmt(x, String, true) : typeof x.v === "string" ? x : mk(x.t, String(x.v), { o: x.o });
function cat(parts) {
  const ps = parts.map((p) => p instanceof N ? str(p) : K(String(p)));
  let v = "";
  for (const p of ps) v += p.v;
  const n = joined2(v, ps);
  if (ps.some((p) => p.holds)) n.holds = true;
  return n;
}
function flat(n) {
  if (n.t !== "cat") return [n];
  if (n.pieces) return n.pieces;
  const out = [], stack = [n];
  while (stack.length) {
    const x = stack.pop();
    if (x.t === "cat") for (let i2 = x.parts.length - 1; i2 >= 0; i2--) stack.push(x.parts[i2]);
    else if (x.v !== "") out.push(x);
  }
  return n.pieces = out;
}
function slice(n, s, e) {
  if (s <= 0 && e >= n.v.length) return n;
  if (s >= e) return K("");
  if (n.t === "k") return K(n.v.slice(s, e));
  if (n.t === "cat") {
    const ps = flat(n), got = [];
    if (!n.starts) {
      let at2 = 0;
      n.starts = ps.map((p) => {
        const x = at2;
        at2 += p.v.length;
        return x;
      });
    }
    let lo = 0, hi = ps.length - 1;
    while (lo < hi) {
      const m = lo + hi + 1 >> 1;
      if (n.starts[m] <= s) lo = m;
      else hi = m - 1;
    }
    for (; lo < ps.length && n.starts[lo] < e; lo++) {
      const p = ps[lo], at2 = n.starts[lo], a = Math.max(s - at2, 0), b = Math.min(e - at2, p.v.length);
      if (a < b) got.push(slice(p, a, b));
    }
    if (n.holds) return cutOf(n, s, joined2(n.v.slice(s, e), got));
    return got.length === 1 ? got[0] : joined2(n.v.slice(s, e), got);
  }
  if (n.t === "sub") return cut(n.v.slice(s, e), n.src, n.s + s, n.s + e);
  return cut(n.v.slice(s, e), n, s, e);
}
var parseNode = (n, f) => {
  const p = flat(n);
  const v = f(n.v);
  if (p.length === 1 && p[0].t === "fmt" && p[0].plain && Object.is(p[0].num.v, v)) return p[0].num;
  return mk("parse", v, { str: n, f });
};
var num = (x) => x instanceof N ? typeof x.v === "string" ? parseNode(x, Number) : typeof x.v === "boolean" ? mk(x.t, Number(x.v), { o: x.o }) : x : x;
function deep(x, seen = /* @__PURE__ */ new Map()) {
  if (x instanceof N) return x.v;
  if (typeof x !== "object" || x === null) return x;
  if (seen.has(x)) return seen.get(x);
  if (shy.has(x)) return x;
  if (twins.has(x)) return twins.get(x);
  const arr = Array.isArray(x), proto = Object.getPrototypeOf(x);
  if (x instanceof Map) {
    const m = /* @__PURE__ */ new Map();
    let changed2 = false;
    seen.set(x, m);
    for (const [k, v] of Map.prototype.entries.call(x)) {
      const w = deep(v, seen);
      if (w !== v) changed2 = true;
      m.set(k, w);
    }
    if (!changed2) seen.set(x, x);
    return changed2 ? m : x;
  }
  if (!arr && proto !== Object.prototype && proto !== null) return x;
  const copy2 = arr ? [] : Object.create(proto);
  seen.set(x, copy2);
  let changed = false;
  for (const k of Object.keys(x)) {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (d.get) return seen.set(x, x), x;
    const v = deep(x[k], seen);
    if (v !== x[k]) changed = true;
    if (k === "__proto__") Object.defineProperty(copy2, k, { ...d, value: v });
    else copy2[k] = v;
  }
  if (arr) copy2.length = x.length;
  if (!changed) seen.set(x, x);
  return changed ? copy2 : x;
}
function shown(root3) {
  const looks = (x) => typeof x === "object" && x !== null && !shy.has(x) && !wraps.has(x) && (Array.isArray(x) || x instanceof Map || Object.prototype.toString.call(x) === "[object Object]" || !(x instanceof N) && typeof Object.getPrototypeOf(x)?.constructor === "function" && rawText(Object.getPrototypeOf(x).constructor).includes(MARK) && !(x instanceof Error || x instanceof Date || x instanceof Set || x instanceof Promise || ArrayBuffer.isView(x)));
  const each = (x, f) => {
    if (x instanceof Map) Map.prototype.forEach.call(x, f);
    else for (const k of Object.keys(x)) {
      const d = Object.getOwnPropertyDescriptor(x, k);
      if ("value" in d) f(d.value);
    }
  };
  if (root3 instanceof N || typeof root3 !== "object" || root3 === null) return u(root3);
  const seen = /* @__PURE__ */ new Set([root3]), list2 = [root3];
  let any = false;
  while (list2.length && !any) {
    const x = list2.pop();
    if (looks(x)) each(x, (v) => {
      if (v instanceof N) any = true;
      else if (typeof v === "object" && v !== null && !seen.has(v)) {
        seen.add(v);
        list2.push(v);
      }
    });
  }
  if (!any) return root3;
  const done = /* @__PURE__ */ new Map(), go = (x) => {
    if (x instanceof N) return x.v;
    if (!looks(x)) return x;
    if (done.has(x)) return done.get(x);
    if (x instanceof Map) {
      const m = /* @__PURE__ */ new Map();
      Object.setPrototypeOf(m, Object.getPrototypeOf(x));
      done.set(x, m);
      Map.prototype.forEach.call(x, (v, k) => Map.prototype.set.call(m, k, go(v)));
      return m;
    }
    const copy2 = Array.isArray(x) ? new Array(x.length) : Object.create(Object.getPrototypeOf(x)), ds = Object.getOwnPropertyDescriptors(x);
    done.set(x, copy2);
    if (Array.isArray(x) && copy2.constructor !== x.constructor) Object.setPrototypeOf(copy2, Object.getPrototypeOf(x));
    for (const k of Reflect.ownKeys(ds)) if ("value" in ds[k]) ds[k].value = go(ds[k].value);
    return Object.defineProperties(copy2, ds);
  };
  try {
    return go(root3);
  } catch {
    return deep(root3);
  }
}
var loosely = new Function("o", "k", "v", "o[k] = v");
var nativeSet = /* @__PURE__ */ new Map();
function hostSetter(o, k) {
  if (typeof o !== "object" && typeof o !== "function" || o === null) return false;
  if (Object.prototype.hasOwnProperty.call(o, k)) return o.nodeType === void 0 && typeof o.cssText === "string";
  let p = Object.getPrototypeOf(o);
  if (p === Object.prototype || p === null || Array.isArray(o)) return false;
  let m = nativeSet.get(p);
  if (!m) nativeSet.set(p, m = /* @__PURE__ */ new Map());
  if (m.has(k)) return m.get(k);
  let r = false;
  for (let q = p; q; q = Object.getPrototypeOf(q)) {
    const d = Object.getOwnPropertyDescriptor(q, k);
    if (d) {
      r = !!d.set && /\[native code\]/.test(rawText(d.set));
      break;
    }
  }
  m.set(k, r);
  return r;
}
function createRuntime(lits, opts = {}) {
  const written5 = /* @__PURE__ */ new WeakMap(), ready = [];
  const phase = { ticks: 0, calls: 0, done: false, late: false, timers: false }, takes2 = /* @__PURE__ */ new WeakSet(), errors = /* @__PURE__ */ new WeakMap();
  const blind = /* @__PURE__ */ new Map(), carries = opts.carries || ((x) => x instanceof N);
  const outputs = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map(), owner2 = /* @__PURE__ */ new WeakMap(), last2 = /* @__PURE__ */ new WeakMap(), cleanup = [];
  const mine = /* @__PURE__ */ new WeakMap(), nodes = new Array(lits.length);
  const limit = opts.maxLoops ?? TURNS, most2 = opts.maxCalls ?? Infinity, watched = watch();
  const stop = (e) => {
    phase.stopped ||= e;
    throw e;
  };
  const look3 = () => {
    try {
      watched.look();
    } catch (e) {
      stop(e);
    }
  };
  begin(look3);
  const busy = () => {
    stop(new Error("Stopped: it called its functions more than " + most2.toLocaleString("en-US") + " times."));
  };
  let ticks = 0, seed = 49734321, superArgs = null;
  const today = () => (opts.now ?? 17672256e5) + Math.floor(opts.clock?.now() ?? 0);
  function record(site2, info, node) {
    const n = counts.get(site2) || 0;
    counts.set(site2, n + 1);
    const key = site2 + ":" + n;
    if (phase.done) {
      phase.late = true;
      info = { ...info, late: true, used: USED.test(G.event?.isTrusted && G.event.type) };
    }
    if (info.el) {
      let was = written5.get(info.el);
      if (!was) written5.set(info.el, was = /* @__PURE__ */ new Map());
      const slot = info.kind + " " + (info.name || ""), old = was.get(slot);
      if (old !== void 0) {
        outputs.delete(old);
        blind.delete(old);
      }
      was.set(slot, key);
    }
    if (!(node instanceof N) && !info.always) {
      if (info.kind === "text" || typeof node === "number" || typeof node === "string" && /^\s*[-.\d]/.test(node)) blind.set(key, { key, site: site2, ...info, node: K(typeof node === "number" ? node : String(node)), blind: true, get value() {
        return node;
      } });
      return;
    }
    outputs.set(key, { key, site: site2, ...info, node: node instanceof N ? node : null, get value() {
      return u(node);
    } });
  }
  const names4 = createNames(lits, (id2) => rt.L(id2));
  const ours = (f) => {
    let r = mine.get(f);
    if (r === void 0) mine.set(f, r = rawText(f).includes(MARK));
    return r;
  };
  const cb = (f) => typeof f !== "function" || ours(f) ? f : function(...a) {
    return invoke(f, this, a);
  };
  const truthy = (f) => typeof f !== "function" ? f : function(...a) {
    return !!u(invoke(f, this, a));
  };
  function prim(o, hint = "default") {
    if (o === null || typeof o !== "object" && typeof o !== "function" || o instanceof N) return o;
    const ex = o[Symbol.toPrimitive];
    if (ex != null) {
      const r = directly(ex, o, [hint]);
      if (r instanceof N || r === null || typeof r !== "object") return r;
      throw new TypeError("Cannot convert object to primitive value");
    }
    for (const k of hint === "string" ? ["toString", "valueOf"] : ["valueOf", "toString"]) {
      const f = o[k];
      if (typeof f === "function") {
        const r = Array.isArray(o) && f === AP3.toString ? invoke(AP3.join, o, []) : directly(f, o, []);
        if (r instanceof N || r === null || typeof r !== "object" && typeof r !== "function") return r;
      }
    }
    throw new TypeError("Cannot convert object to primitive value");
  }
  let direct = false;
  const directly = (f, self, a, s) => {
    direct = true;
    try {
      return invoke(f, self, a, s);
    } finally {
      direct = false;
    }
  };
  const text = (x) => {
    x = prim(x, "string");
    return x instanceof N ? str(x) : `${x}`;
  };
  const special = /* @__PURE__ */ new Map();
  const def = (o, names5, f) => {
    for (const k of names5.split(" ")) {
      const g = o && o[k];
      if (g) special.set(g, typeof f === "function" ? (self, a, s) => f(self, a, s, g, k) : f);
    }
  };
  const items = (x) => !(x instanceof N) ? edge.unboxed(x) : typeof x.v === "string" ? Array.from(x.v.split(""), (_, i2) => slice(x, i2, i2 + 1)) : x.v;
  const raw = (self, a, s, f) => f.apply(items(self), a.map(cb));
  const AP3 = Array.prototype;
  const kept = (self, a, s, f) => f.apply(items(self), a);
  def(AP3, "map forEach reduce reduceRight flatMap sort toSorted", raw);
  def(AP3, "push unshift splice concat slice flat reverse fill pop shift entries values at toReversed toSpliced with copyWithin", kept);
  {
    const f = AP3.push, old = special.get(f);
    special.set(f, (self, a, s) => a.length === 1 && typeof a[0] !== "function" && Array.isArray(self) ? f.call(self, a[0]) : old(self, a, s, f));
  }
  def(AP3, "filter find findIndex findLast findLastIndex some every", (self, a, s, f) => f.call(items(self), truthy(a[0]), a[1]));
  def(AP3, "includes indexOf lastIndexOf", (self, a, s, f) => {
    self = items(self);
    const l = new Array(self?.length >>> 0);
    for (let i2 = 0; i2 < l.length; i2++) if (i2 in self) l[i2] = u(self[i2]);
    return f.apply(l, a.map(u));
  });
  const joining = /* @__PURE__ */ new Set();
  def(AP3, "join", (self, a) => {
    self = items(self);
    if (joining.has(self)) return "";
    joining.add(self);
    try {
      return join(self, a);
    } finally {
      joining.delete(self);
    }
  });
  const join = (self, a) => {
    const sep = a.length && a[0] !== void 0 ? isObj(a[0]) ? text(a[0]) : a[0] : ",", parts = [];
    Array.from({ length: u(self.length) }, (_, i2) => self[i2]).forEach((x, i2) => {
      if (i2) parts.push(sep);
      parts.push(x == null ? "" : text(x));
    });
    return parts.some((p) => p instanceof N) ? rejoined(cat(parts), parts.filter((x, i2) => i2 % 2 === 0), u(sep)) : parts.join("");
  };
  def(Array, "from of", (self, a, s, f, k) => k === "from" ? f.call(self, rt.it(a[0]), ...a.slice(1).map(cb)) : kept(self, a, s, f));
  const plainArgs = (self, a, s, f) => f.apply(self, a.map((x) => u(x)));
  def(Object, Object.getOwnPropertyNames(Object).filter((k) => typeof Object[k] === "function").join(" "), plainArgs);
  def(Object.prototype, "hasOwnProperty isPrototypeOf propertyIsEnumerable", plainArgs);
  let tag = null;
  def(Object.prototype, "toString", (self, a, s, f) => {
    tag = null;
    const r = f.call(u(self)), t = tag;
    tag = null;
    return t instanceof N && r === `[object ${t.v}]` ? cat(["[object ", str(t), "]"]) : r;
  });
  def(Reflect, Reflect.ownKeys(Reflect).filter((k) => typeof k === "string" && k !== "apply").join(" "), (self, a, s, f, k) => f.apply(self, a.map((x, i2) => k === "set" && i2 === 2 ? x : x instanceof N ? x.v : x)));
  def(Reflect, "apply", (self, a, s, f) => {
    const l = a[2];
    if (typeof a[0] !== "function" || !isObj(l)) return f.apply(self, a.map(u));
    const list2 = [], n = Math.min(Math.max(Math.trunc(Number(u(l.length))) || 0, 0), 2 ** 32);
    for (let i2 = 0; i2 < n; i2++) list2.push(l[i2]);
    return invoke(a[0], a[1], list2, s);
  });
  def(WeakSet.prototype, "add has delete", plainArgs);
  def(WeakMap.prototype, "get has delete", plainArgs);
  def(Object, "values entries fromEntries keys freeze create defineProperty groupBy isFrozen getPrototypeOf", (self, a, s, f) => f.apply(self, a.map((x, i2) => i2 ? x : u(x))));
  def(Object, "defineProperty", (self, a, s, f) => f.call(self, a[0], u(a[1]), Object.fromEntries(Object.entries(a[2]).map(([k, v]) => [k, k === "value" ? v : u(v)]))));
  keepJson(special, { invoke, text, window: opts.window });
  def(Object, "assign", (self, a, s, f) => {
    if (a[0] == null || a[0] instanceof N) return f.apply(self, a.map(u));
    const t = Object(a[0]);
    for (const o of a.slice(1)) if (o instanceof N ? typeof o.v === "string" : o) {
      for (const k of Object.keys(u(o))) rt.set(t, names4.name(o, k), rt.get(o, k), "assign");
      if (typeof o === "object" && !(o instanceof N)) {
        for (const k of Object.getOwnPropertySymbols(o)) if (Object.prototype.propertyIsEnumerable.call(o, k)) t[k] = o[k];
      }
    }
    return t;
  });
  const IP = globalThis.Iterator?.prototype;
  def(IP, "filter some every find", (self, a, s, f) => f.call(self, truthy(a[0])));
  def(IP, "map flatMap forEach reduce", raw);
  def(Map.prototype, "get has delete", (self, a, s, f) => f.call(self, u(a[0])));
  def(Map.prototype, "set", (self, a, s, f) => f.call(self, u(a[0]), a[1]));
  def(Map.prototype, "forEach", raw);
  def(Set.prototype, "add has delete", (self, a, s, f) => f.call(self, u(a[0])));
  def(Set.prototype, "forEach", raw);
  def(WeakMap.prototype, "set", kept);
  def(Promise.prototype, "then catch finally", raw);
  def(Promise, "resolve reject all allSettled race any", kept);
  def(Promise, "try", (self, a, s, f) => f.call(self, cb(a[0]), ...a.slice(1)));
  def(Promise, "withResolvers", (self, a, s, f) => {
    const r = f.call(self);
    takes2.add(r.resolve).add(r.reject);
    return r;
  });
  def(Array, "fromAsync", (self, a, s, f) => f.call(self, a[0], ...a.slice(1).map(cb)));
  def(Object.getPrototypeOf(async function* () {
  }).prototype, "next return throw", raw);
  def(Math, Object.getOwnPropertyNames(Math).filter((k) => OPS[k]).join(" "), (self, a, s, f, k) => a.length === 1 && typeof a[0] === "number" ? f(a[0]) : op(k, ...a.map((x) => typeof x === "number" ? x : num(prim(x, "number")))));
  def(Math, "pow", (self, a, s, f) => a.some((x) => isBig(u(x))) ? f(...a.map(u)) : rt.B("**", num(a[0]), num(a[1])));
  def(Math, "random", () => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  });
  def(Date, "now", today);
  special.set(exec, (self, a, s, f) => {
    const m = f.apply(self, a.map((x2) => deep(x2))), x = a[0];
    if (!(x instanceof N) || !m) return m;
    const n = str(x);
    return traceResult(m, self, n.v, (s2, e) => slice(n, s2, e), n);
  });
  special.set(Number, (self, a) => a.length ? number4(a[0]) : 0);
  special.set(BigInt, (self, a, s, f) => {
    const x = prim(a[0], "number");
    return !(x instanceof N) ? f(x) : typeof x.v === "string" ? parseNode(x, BigInt) : isBig(x.v) ? x : big("BigInt", x);
  });
  def(BigInt, "asIntN asUintN", (self, a, s, f, k) => isBig(u(a[1])) ? big(k, num(a[0]), a[1]) : f(...a.map(u)));
  special.set(parseFloat, (self, a) => numText(a[0], parseFloat));
  special.set(parseInt, (self, a) => a[0] instanceof N && typeof a[0].v === "number" && Object.is(parseInt(a[0].v, u(a[1])), Math.trunc(a[0].v)) ? op("trunc", a[0]) : numText(a[0], (s) => parseInt(s, u(a[1]))));
  special.set(Number.parseFloat, special.get(parseFloat));
  special.set(Number.parseInt, special.get(parseInt));
  special.set(String, (self, a) => a.length ? typeof a[0] === "symbol" ? invoke(Symbol.prototype.toString, a[0], []) : text(a[0]) : "");
  special.set(Boolean, (self, a) => !!u(a[0]));
  const numText = (x, f) => {
    x = prim(x, "string");
    return x instanceof N ? typeof x.v !== "number" ? parseNode(str(x), f) : Object.is(f(x.v), x.v) ? x : parseNode(str(x), f) : f(x);
  };
  const number4 = (x) => {
    x = prim(x, "number");
    return x instanceof N ? isBig(x.v) ? big("Number", x) : num(x) : Number(x);
  };
  const far = (v) => opts.carries ? mk("origin", v, { o: { kind: "lost", far: true } }) : v, big = (k, ...a) => bigOp(far, k, ...a);
  const numeric = (x) => {
    x = prim(x, "number");
    return x instanceof N ? num(x) : typeof x === "bigint" ? x : Number(x);
  };
  const dates = trackDates({ N, mk, op, u, deep, numeric, prim, def, special, invoke, clock: today });
  const FP2 = Function.prototype;
  cleanup.push(pose());
  def(FP2, "toString", (self, a, s, f) => typeof self === "function" ? code2(self, f, s) : f.apply(u(self), a));
  special.set(FP2.call, (self, a, s) => invoke(self, a[0], a.slice(1), s));
  special.set(FP2.apply, (self, a, s) => invoke(self, a[0], Array.from(edge.it(a[1] || [])), s));
  special.set(FP2.bind, (self, a) => {
    if (!ours(self) && !special.has(self)) return FP2.bind.apply(self, a);
    const b = function(...r) {
      return new.target ? Reflect.construct(self, [...a.slice(1), ...r]) : invoke(self, a[0], [...a.slice(1), ...r]);
    };
    asBound(b);
    mine.set(b, true);
    Object.defineProperty(b, "name", { value: "bound " + self.name, configurable: true });
    Object.defineProperty(b, "length", { value: Math.max(0, self.length - Math.max(a.length - 1, 0)), configurable: true });
    return b;
  });
  const texts3 = /* @__PURE__ */ new WeakMap();
  function code2(f, ask, s) {
    if (texts3.has(f)) return texts3.get(f);
    const v = ask.call(f), at2 = written(f), note2 = opts.carries && ((text2) => mk("origin", text2, { o: { kind: "code", at: at2?.home === opts.home ? at2 : opts.sites?.[s], own: !!at2 } }));
    if (at2?.home !== opts.home || v !== opts.source.slice(at2.start, at2.end)) return note2 ? note2(v) : v;
    const inside5 = lits.filter((l) => l.start >= at2.start && l.end <= at2.end && l.role !== "loop" && l.value !== "" && (l.kind === "num" ? l.raw === String(l.value) && typeof l.value === "number" : l.kind === "str" ? l.raw.slice(1, -1) === l.value : l.kind === "tpl" && l.raw === l.value));
    let r = note2 ? note2(v) : v;
    if (inside5.length && inside5.length <= 500) {
      const parts = [], put = (to) => {
        if (to > from2) parts.push(note2 ? note2(opts.source.slice(from2, to)) : opts.source.slice(from2, to));
        from2 = to;
      };
      let from2 = at2.start;
      for (const l of inside5.sort((a, b) => a.start - b.start)) {
        const q = l.kind === "str" ? 1 : 0;
        put(l.start + q);
        parts.push(rt.L(l.id));
        from2 = l.end - q;
      }
      put(at2.end);
      r = cat(parts);
    }
    texts3.set(f, r);
    return r;
  }
  const G = opts.window || globalThis;
  for (const [k, clear, extra2 = 1] of [["setTimeout", "clearTimeout", 2], ["setInterval", "clearInterval", 2], ["setImmediate", "clearImmediate"], ["requestAnimationFrame", "cancelAnimationFrame"], ["requestIdleCallback", "cancelIdleCallback"]]) {
    const f = G[k], own4 = opts.clock;
    if (!f) continue;
    special.set(f, (self, a) => {
      phase.timers = true;
      const g = cb(a[0]), go = typeof g !== "function" ? u(g) : function(...x) {
        ticks = 0;
        watched.fresh();
        return g.apply(this, x);
      }, rest2 = [...a.slice(1, extra2).map(u), ...a.slice(extra2)];
      const id2 = own4 ? own4[k](go, ...rest2) : f.call(G, go, ...rest2);
      if (!own4) cleanup.push(() => G[clear]?.(id2));
      return id2;
    });
    if (own4 && G[clear]) special.set(G[clear], (self, a) => own4[clear](u(a[0])));
  }
  if (opts.clock) {
    cleanup.push(() => opts.clock.stop());
    if (G.performance) special.set(G.performance.now, () => opts.clock.now());
  }
  if (G.queueMicrotask) special.set(G.queueMicrotask, (self, a) => G.queueMicrotask(cb(a[0])));
  if (typeof console !== "undefined") for (const k of ["log", "info", "warn", "error", "debug"]) special.set(console[k], (self, a, s) => rt.callm(console, k, a, s ?? k));
  const noted = (x, a) => {
    if (x instanceof Error) {
      const m = a.find((n) => n instanceof N && String(n.v) === x.message);
      if (m) errors.set(x, str(m));
    }
    return x;
  };
  const message = (o, v) => {
    const m = typeof v === "string" && errors.get(o);
    return m && m.v === v ? m : v;
  };
  def(Error.prototype, "toString", (self, a, s, f) => {
    const m = isObj(self) && message(self, self.message);
    if (!(m instanceof N)) return f.call(self);
    const name = self.name === void 0 ? "Error" : text(self.name);
    return u(name) === "" ? m : m.v === "" ? name : cat([name, ": ", m]);
  });
  names4.builtins(special, cb);
  if (G.EventTarget) special.set(G.EventTarget.prototype.addEventListener, (self, a) => {
    self ??= G;
    const when = String(u(a[0]));
    if ((self === G || self.nodeType === 9) && /^(DOMContentLoaded|load|pageshow)$/.test(when)) {
      ready.push([when, a[1]]);
      return;
    }
    const args = a.map((x) => deep(x));
    self.addEventListener(...args);
    cleanup.push(() => self.removeEventListener(...args));
  });
  if (G.Element) {
    const E = G.Element.prototype;
    const nodesIn = (self, a, s, f) => f.apply(self, a.map((x) => {
      if (!(x instanceof N) && typeof x !== "string" && typeof x !== "number") return x;
      const t = G.document.createTextNode(u(x));
      record(s, { kind: "text", el: t }, str(x));
      return t;
    }));
    def(E, "append prepend replaceChildren before after replaceWith", nodesIn);
    def(G.DocumentFragment?.prototype, "append prepend replaceChildren", nodesIn);
    def(G.CharacterData?.prototype, "before after replaceWith", nodesIn);
    def(G.Document.prototype, "createTextNode", (self, a, s, f) => {
      const t = f.call(self, u(a[0]));
      record(s, { kind: "text", el: t }, str(a[0]));
      return t;
    });
    def(E, "setAttribute", (self, a, s, f) => {
      f.call(self, u(a[0]), u(a[1]));
      attr(self, String(u(a[0])), str(a[1]), s);
    });
    def(E, "setAttributeNS", (self, a, s, f) => {
      f.call(self, u(a[0]), u(a[1]), u(a[2]));
      attr(self, String(u(a[1])), str(a[2]), s);
    });
    def(G.CSSStyleDeclaration.prototype, "setProperty", (self, a, s, f) => {
      f.apply(self, a.map(u));
      record(s, { kind: "style", el: owner2.get(self), name: String(u(a[0])) }, str(a[1]));
    });
  }
  const edge = createEdge({ tells: !!opts.carries, G, def, special, invoke, text, truthy, ours, mine, record, written: written5, outputs, blind, owner: owner2, html, front: names4.front, get rt() {
    return rt;
  } });
  function attr(el, name, node, site2) {
    if (name === "style" && carries(node)) {
      for (const d of styles(node.v)) record(site2, { kind: "style", el, name: d.name }, slice(node, d.s, d.e));
    } else record(site2, { kind: "attr", el, name }, node);
  }
  function invoke(f, self, a, site2) {
    if (typeof f !== "function") throw new TypeError(where(site2) + " is not a function");
    if (ours(f)) return Reflect.apply(f, self, a);
    const s = special.get(f);
    if (s) return s(self, a, site2, f);
    if (takes2.has(f)) return f.apply(self, a);
    if (self instanceof N && typeof self.v === "string" && typeof f.name === "string" && String.prototype[f.name] === f) return primitive(self, f.name, a, site2);
    return edge.call(f, self, a);
  }
  const where = (s) => {
    let x = opts.sites?.[s];
    if (!x) return "That value";
    let out = "", depth2 = 0, src = opts.source;
    if (x.text) {
      x = x.text;
      src = x.src;
    }
    for (const c of src.slice(...x.of || [x.start, x.end])) {
      if (c === ")" && !--depth2) out += "(...)";
      else if (c === "(") depth2++;
      else if (!depth2) out += c;
    }
    return /^\(|[`'{]/.test(out) || depth2 ? "That value" : out.trim() || "That value";
  };
  function primitive(o, k, a, site2) {
    const v = u(o), t = typeof v;
    if (t === "number" || t === "bigint") {
      if (["toFixed", "toString", "toLocaleString", "toPrecision", "toExponential"].includes(k)) {
        const pa = a.map((x) => deep(x));
        return o instanceof N ? fmt(o, (x) => x[k](...pa), k === "toString" && !pa.length) : v[k](...pa);
      }
      if (k === "valueOf") return o;
    }
    if (t === "string") {
      const n = wrap(o), L = v.length, p = a.map(u);
      const idx = (i2, d) => i2 === void 0 ? d : (i2 = Math.trunc(i2) || 0) < 0 ? Math.max(L + i2, 0) : Math.min(i2, L);
      if (o instanceof N && OWN[k] && isObj(a[0]) && !(a[0] instanceof RegExp)) {
        const f2 = a[0][OWN[k]];
        if (typeof f2 === "function" && ours(f2)) return invoke(f2, a[0], [o, ...a.slice(1)], site2);
      }
      if (o instanceof N) switch (k) {
        case "slice":
          return slice(n, idx(p[0], 0), idx(p[1], L));
        case "substring": {
          const x = Math.min(Math.max(p[0] || 0, 0), L), y = p[1] === void 0 ? L : Math.min(Math.max(p[1] || 0, 0), L);
          return slice(n, Math.min(x, y), Math.max(x, y));
        }
        case "substr": {
          const x = idx(p[0], 0);
          return slice(n, x, p[1] === void 0 ? L : Math.min(L, x + Math.max(0, p[1])));
        }
        case "charAt":
          return p[0] >= 0 || p[0] === void 0 ? slice(n, p[0] || 0, (p[0] || 0) + 1) : "";
        case "at": {
          const i2 = p[0] < 0 ? L + p[0] : p[0] || 0;
          return i2 >= 0 && i2 < L ? slice(n, i2, i2 + 1) : void 0;
        }
        case "trim":
        case "trimStart":
        case "trimEnd": {
          const s = k === "trimEnd" ? 0 : L - v.trimStart().length, e = k === "trimStart" ? L : v.trimEnd().length;
          return slice(n, s, Math.max(s, e));
        }
        case "split":
          if (p[0] === "" && o.t === "fmt" && isBig(o.num.v) && L > 40) return v.split(...p);
          if (!builtin(k, p[0])) break;
          if (typeof p[0] === "string") {
            let at2 = -p[0].length;
            return v.split(...p).map((x) => {
              const i2 = at2 + p[0].length;
              return slice(n, i2, at2 = i2 + x.length);
            });
          }
          return splitAt(v.split(...p), p[0], v, (s, e) => slice(n, s, e));
        case "match":
        case "matchAll":
          if (builtin(k, p[0])) {
            const r2 = v[k](p[0]), cut2 = (s, e) => slice(n, s, e);
            return k === "matchAll" ? traceEach(r2, p[0], v, cut2, o) : r2 && "index" in r2 ? traceResult(r2, p[0], v, cut2, o) : traceAll(r2, p[0], v, cut2);
          }
          break;
        case "toUpperCase":
        case "toLowerCase": {
          const r2 = v[k]();
          if (r2.length === L) return mk("case", r2, { src: n, f: (x) => x[k]() });
          break;
        }
        case "toString":
        case "valueOf":
          return o;
        case "toLocaleString":
          if (v[k] === OP.toLocaleString) return o;
      }
      if (a.some((x) => x instanceof N) || o instanceof N || typeof a[1] === "function" && (k === "replace" || k === "replaceAll")) switch (k) {
        case "concat":
          return cat([o, ...a]);
        case "padStart":
        case "padEnd": {
          const r2 = v[k](...p);
          if (!(o instanceof N) || r2.length === L && !flat(o).some((p2) => dates.reads(p2.t === "fmt" ? p2.num : p2))) return o instanceof N ? unpadded(n, (x) => x[k](...p), k) : r2;
          const pad2 = K(k === "padStart" ? r2.slice(0, r2.length - L) : r2.slice(L));
          return mk("pad", r2, { src: n, f: (x) => x[k](...p), pad: pad2.v, side: k });
        }
        case "replace":
        case "replaceAll": {
          const by = p[1];
          if (!builtin(k, p[0]) || typeof by === "object" || typeof by === "symbol") break;
          const out = [], hits = [], made2 = [], as2 = a[1] instanceof N ? str(a[1]) : K(String(by)), marks = typeof by === "function" ? null : template(as2.v);
          let at2 = 0;
          v[k](p[0], (...m) => {
            const named = typeof m[m.length - 1] === "object" ? m.pop() : null, i2 = m[m.length - 2];
            hits.push([i2, m[0].length, trace(m.slice(0, -2), named, p[0], v, i2, (s, e) => slice(n, s, e)), named]);
            return "";
          });
          for (const [i2, len, [, ...groups], named] of hits) {
            out.push(slice(n, at2, i2));
            at2 = i2 + len;
            const here = slice(n, i2, at2), first = out.length;
            let from2 = 0;
            if (!marks) {
              out.push(text(invoke(by, void 0, [here, ...groups, i2, o, ...named ? [named] : []])));
              made2.push(u(out[out.length - 1]));
              continue;
            }
            for (const { s, e, c, d, name } of marks) {
              let r2, rest2 = "";
              if (c) r2 = c === "$" ? "$" : c === "&" ? here : c === "`" ? slice(n, 0, i2) : slice(n, at2, L);
              else if (d) {
                const g = +d <= groups.length && +d ? +d : +d[0] && +d[0] <= groups.length ? +d[0] : 0;
                if (!g) continue;
                r2 = groups[g - 1] ?? "";
                rest2 = String(g) === d || "0" + g === d ? "" : d.slice(1);
              } else if (named) r2 = named[name] ?? "";
              else continue;
              out.push(slice(as2, from2, s), r2, rest2);
              from2 = e;
            }
            out.push(slice(as2, from2, as2.v.length));
            made2.push(out.slice(first).map(u).join(""));
          }
          out.push(slice(n, at2, L));
          if (!(o instanceof N)) return out.some((x) => x instanceof N && x.t !== "k") ? cat(out) : out.map(u).join("");
          const f2 = marks && ((x) => x[k](typeof p[0] === "string" ? p[0] : new RegExp(p[0]), as2.v));
          return note(cat(out), { src: n, f: f2, hits: hits.map(([i2, len], j) => [i2, len, made2[j]]) });
        }
      }
    }
    const f = v[k];
    if (typeof f !== "function") throw new TypeError(where(site2) + " is not a function");
    if (ours(f)) return Reflect.apply(f, !(o instanceof N) ? v : rawText(f).includes(STRICT) ? o : edge.box(o), a);
    const r = f.apply(v, a.map((x, i2) => typeof x === "function" && i2 === 1 && /^replace/.test(k) ? (...y) => u(invoke(x, void 0, y)) : deep(x)));
    if (o instanceof N && t === "string" && (k === "charCodeAt" || k === "codePointAt")) return letterCode(o, u(a[0]), r) ?? r;
    return t === "string" && edge.word(o, k, a, r) || r;
  }
  const plus = op;
  const more = (x, d) => {
    if (isBig(u(x))) {
      d = BigInt(d);
      const on = x instanceof N && x.by !== void 0, r = on ? big("+", x.args[0], x.by + d) : big("+", x, d);
      if (r instanceof N) r.by = on ? x.by + d : d;
      return r;
    }
    if (!(x instanceof N)) return x + d;
    if (x.by !== void 0) return step("+", x.v + d, x.a, x.by + d, true);
    return step("+", x.v + d, x, d, Number.isSafeInteger(x.v));
  };
  function slow(o, a, b) {
    const c = COMPARE[o];
    if (c) {
      const x2 = u(a), y2 = u(b);
      if (o === "in") names4.see(y2, a);
      if (o === "instanceof") return edge.lineage(() => c(x2, y2));
      if (o === "===" || o === "!==" || o === "in") return c(x2, y2);
      const ox = isObj(x2), oy = isObj(y2);
      if (!ox && !oy) return c(x2, y2);
      if (o === "==" || o === "!=") return ox && oy || x2 == null || y2 == null ? c(x2, y2) : c(u(prim(x2)), u(prim(y2)));
      return c(u(prim(x2, "number")), u(prim(y2, "number")));
    }
    if (isObj(a)) a = prim(a, o === "+" ? "default" : "number");
    if (isObj(b)) b = prim(b, o === "+" ? "default" : "number");
    if (!(a instanceof N) && !(b instanceof N)) return OPS[o](a, b);
    const x = u(a), y = u(b);
    if (typeof x === "symbol" || typeof y === "symbol") return OPS[o](x, y);
    if (o === "+" && (typeof x === "string" || typeof y === "string")) return cat([a, b]);
    if (isBig(x) || isBig(y)) return big(o, num(a), num(b));
    return op(o, num(a), num(b));
  }
  const simple2 = (o) => {
    if (typeof o !== "object" || o === null) return false;
    const p = Object.getPrototypeOf(o);
    if (p === AP3) return Array.isArray(o);
    if (p === OP) return !acts;
    if (p === lately) return true;
    let r = tame.get(p);
    if (r === void 0) {
      r = p !== null;
      for (let q = p; r && q !== OP; q = Object.getPrototypeOf(q)) {
        const c = q && Object.getOwnPropertyDescriptor(q, "constructor")?.value;
        r = typeof c === "function" && ours(c) && c.prototype === q;
      }
      if (acts) r = false;
      if (p !== null) tame.set(p, r);
    }
    if (r) lately = p;
    return r;
  };
  const tame = /* @__PURE__ */ new WeakMap(), OP = Object.prototype, acts = /cssText|nodeType/.test(opts.source);
  let lately = 0;
  const called2 = () => {
    if ((++phase.calls & 1023) === 0) look3();
    return phase.calls > most2;
  };
  const LOG = /* @__PURE__ */ new Set(["log", "info", "warn", "error", "debug"]);
  const rt = {
    u,
    num: numeric,
    type: (x) => typeof u(x),
    t: (x) => typeof x === "boolean" ? x : !!u(x),
    L: (id2) => nodes[id2] ||= mk("lit", lits[id2].value, { id: id2, tally: lits[id2].tally }),
    tick() {
      phase.ticks++;
      if (++ticks > limit) stop(new Error("Stopped: a loop ran more than " + limit.toLocaleString("en-US") + " times."));
      if ((ticks & 1023) === 0) look3();
    },
    T: (ids, xs) => {
      const p = [];
      ids.forEach((id2, i2) => {
        p.push(rt.L(id2));
        if (i2 < xs.length) p.push(text(xs[i2]));
      });
      return cat(p);
    },
    B(o, a, b) {
      const p = typeof a === "number" ? a : typeof a === "object" && a instanceof N ? a.v : void 0;
      if (typeof p === "number") {
        const q = typeof b === "number" ? b : typeof b === "object" && b instanceof N ? b.v : void 0;
        if (typeof q === "number") {
          let v;
          switch (o) {
            case "+":
              v = p + q;
              break;
            case "-":
              v = p - q;
              break;
            case "*":
              v = p * q;
              break;
            case "/":
              v = p / q;
              break;
            case "%":
              v = p % q;
              break;
            case "<":
              return p < q;
            case ">":
              return p > q;
            case "<=":
              return p <= q;
            case ">=":
              return p >= q;
            case "===":
            case "==":
              return p === q;
            case "!==":
            case "!=":
              return p !== q;
            case "in":
            case "instanceof":
              return slow(o, a, b);
            default:
              v = OPS[o](p, q);
          }
          return typeof a === "number" && typeof b === "number" ? v : step(o, v, a, b);
        }
      }
      return slow(o, a, b);
    },
    U(o, a) {
      if (isObj(a)) a = prim(a, "number");
      if (!(a instanceof N)) return o === "-" ? -a : o === "+" ? +a : ~a;
      if (isBig(a.v)) return o === "+" ? +a.v : big(o === "-" ? "neg" : "~", a);
      return o === "+" ? num(a) : op(o === "-" ? "neg" : "~", num(a));
    },
    lend: (given2) => {
      cleanup.push(borrow(G, given2));
    },
    /** `x || 0` where x is 0 already: it is x that shows, not the spare 0. */
    zero: (x, z) => Object.is(u(x), 0) ? x : z,
    inc: (x, d) => typeof x === "number" ? x + d : more(numeric(x), d),
    /** The same where it can't happen twice (see once.js): a plain sum with a 1 that is written in the code. */
    once: (x, d) => {
      x = typeof x === "number" ? x : numeric(x);
      return x instanceof N && typeof x.v === "number" ? step("+", x.v + d, x, given(d)) : rt.inc(x, d);
    },
    /** A sum with true, false or null written in it. */
    sure: (o, a, b) => rt.B(o, sum2(b) && plainly(a) ? given(Number(a)) : a, sum2(a) && plainly(b) ? given(Number(b)) : b),
    ref: (o, k) => ({ o, k, v: rt.get(o, k) }),
    upd(o, k, d, prefix, s) {
      const old = numeric(rt.get(o, k)), next2 = rt.inc(old, d);
      rt.set(o, k, next2, s);
      return prefix ? next2 : old;
    },
    opset: (r, o, x, s) => rt.set(r.o, r.k, rt.B(o, r.v, x), s),
    /** Is this a list, where the way to a place in it doesn't matter? See dates.pick for when it does. */
    list: (o) => Array.isArray(o) && !dates.any() && !edge.odd(o),
    get(o, k) {
      if (typeof k !== "object" && !edge.odd(o) && simple2(o)) return o[k];
      const i2 = k;
      if (k instanceof N) {
        if (!(o instanceof N)) names4.see(o, k);
        k = k.v;
      }
      if (o instanceof N) {
        const i3 = typeof k === "number" ? k : /^\d+$/.test(String(k)) ? +k : -1;
        return typeof o.v === "string" && i3 >= 0 && i3 < o.v.length ? slice(o, i3, i3 + 1) : o.v[k];
      }
      if (edge.odd(o)) return o[k];
      if (typeof o === "object") {
        const n = edge.unboxed(o);
        if (n !== o && String(k >>> 0) === String(k)) return rt.get(n, k);
      }
      const v = i2 instanceof N ? dates.pick(o, i2, o[k]) : o[k];
      if (k === "style" && o.nodeType === 1) owner2.set(v, o);
      if (k === "message" && isObj(o)) {
        const m = message(o, v);
        if (m instanceof N) return m;
      }
      if (typeof v === "string" && (k === "innerHTML" || k === "textContent" || k === "outerHTML")) {
        const l = last2.get(o);
        if (l && l.k === k && l.now === v) return l.node;
        return reread(o, k, v);
      }
      return edge.got(o, k, v);
    },
    set(o, k, v, site2) {
      const key = k;
      k = u(k);
      if (typeof key !== "object" && !edge.odd(o) && simple2(o)) {
        if (typeof site2 !== "number" || opts.sites?.[site2]?.strict) o[k] = v;
        else loosely(o, k, v);
        return v;
      }
      const put = typeof site2 !== "number" || opts.sites?.[site2]?.strict ? (o2, k2, v2) => {
        o2[k2] = v2;
      } : loosely;
      if (o instanceof N) {
        put(o.v, k, v);
        return v;
      }
      if (edge.odd(o)) {
        put(o, k, v);
        return v;
      }
      if (!hostSetter(o, k)) {
        put(o, k, v);
        if (key instanceof N) names4.keep(o, key);
        if (ArrayBuffer.isView(o) || edge.rebuilds(o)) edge.set(o, k, v);
        return v;
      }
      if (k === "outerHTML" && o.nodeType === 1) {
        const s2 = str(v), near2 = o.parentNode && [o.previousSibling, o.nextSibling, o.parentNode], now2 = [];
        o[k] = u(s2);
        if (near2) for (let x = near2[0] ? near2[0].nextSibling : near2[2].firstChild; x && x !== near2[1]; x = x.nextSibling) now2.push(x);
        html(now2, s2, site2);
        return v;
      }
      o[k] = v instanceof N ? v.v : deep(v);
      const s = str(v);
      if (o.nodeType === void 0 && typeof o.cssText === "string") {
        const el = owner2.get(o);
        if (k === "cssText") attr(el, "style", s, site2);
        else record(site2, { kind: "style", el, name: String(k).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) }, s);
      } else if (o.nodeType) {
        if (k === "innerHTML") html(edge.inside(o), s, site2);
        else if (k === "style") attr(o, "style", s, site2);
        else if (k === "textContent" || k === "innerText" || k === "data" || k === "nodeValue") record(site2, { kind: "text", el: o }, s);
        else if (k === "value" && o.localName === "output") record(site2, { kind: "text", el: o }, s);
        else record(site2, { kind: "attr", el: o, name: String(k) }, s);
        if (s instanceof N && (k === "innerHTML" || k === "textContent")) last2.set(o, { k, now: o[k], node: s });
      } else edge.set(o, k, v);
      return v;
    },
    // A function of the program's own is called right here: one step less on the stack, so recursion can go deeper.
    call: (f, a, s) => called2() ? busy() : mine.get(f) === true ? Reflect.apply(f, void 0, a) : invoke(f, void 0, a, s),
    tag: (f, ids, raws, xs, s) => rt.call(f, [edge.strings(ids, raws), ...xs], s),
    tagm: (o, k, ids, raws, xs, s) => rt.callm(o, k, [edge.strings(ids, raws), ...xs], s),
    built: (x, a) => a.names ? names4.gave(x, a) : x instanceof Date ? dates.built(x, a) : edge.built(noted(x, a), a),
    sup: (f, self, a, s) => typeof f === "function" && /^(toString|valueOf)$/.test(f.name) ? directly(f, self, a, s) : invoke(f, self, a, s),
    asked: () => {
      const d = direct;
      direct = false;
      return d;
    },
    give: (d, x) => {
      if (d === 0) tag = x;
      return d ? x : u(x);
    },
    /** What goes to a built-in parent class. It would take a traced value for an object. */
    base(P2, a) {
      if (P2 === Map || P2 === Set) return names4.bare(P2, a);
      if (P2 === Date && !a.length) return [today()];
      if (P2 === Array) return a.length === 1 && a[0] instanceof N && typeof a[0].v === "number" ? [a[0].v] : a;
      return P2 === Number || P2 === String || P2 === Boolean || P2?.BYTES_PER_ELEMENT ? a.map((x) => deep(x)) : a;
    },
    callref: (r, a, s) => edge.odd(r.o) ? rt.sup(r.v, r.o, a, s) : rt.callm(r.o, r.k, a, s),
    callm(o, k, a, s) {
      if (called2()) busy();
      k = u(k);
      const v = u(o);
      if (typeof v === "string" || typeof v === "number" || isBig(v)) return primitive(o, k, a, s);
      if (typeof v === "object") {
        const n = edge.unboxed(v);
        if (n !== v && v[k] === n.v[k]) return primitive(n, k, a, s);
      }
      if (typeof console !== "undefined" && v === console && LOG.has(k)) {
        a.forEach((x) => record(s, { kind: "log", always: true, method: k, order: outputs.size }, x));
        opts.onLog?.(k, a.map((x) => shown(x)), s);
        return;
      }
      if (k === "format" && v instanceof Intl.NumberFormat) return a[0] instanceof N ? fmt(num(a[0]), (x) => v.format(x)) : v.format(a[0]);
      if ((k === "format" || k === "formatToParts") && v instanceof Intl.DateTimeFormat) return dates.format(v, k, a);
      const f = v[k];
      if (k === "writeText" || typeof f !== "function") {
        if (typeof f !== "function") throw new TypeError(where(s) + " is not a function");
      }
      return k === "toString" || k === "valueOf" ? directly(f, v, a, s) : mine.get(f) === true ? Reflect.apply(f, v, a) : invoke(f, v, a, s);
    },
    new(C, a, s) {
      if (typeof C !== "function") throw new TypeError(where(s) + " is not a constructor");
      if (ours(C)) {
        superArgs = null;
        const x = Reflect.construct(C, a);
        return x instanceof Error ? noted(x, superArgs ? [...superArgs, ...a] : a) : x;
      }
      if (C === Array) return a.length === 1 ? new Array(typeof u(a[0]) === "number" ? u(a[0]) : a[0]) : Array.of(...a);
      if (C === Map) return names4.newMap(rt.it(a[0]));
      if (C === Set) return names4.newSet(rt.it(a[0]));
      if (C === Promise && typeof a[0] === "function") {
        const f = a[0];
        return new Promise((yes, no) => {
          takes2.add(yes).add(no);
          invoke(f, void 0, [yes, no]);
        });
      }
      if (C === Promise) return new C(...a);
      if (C === Proxy) {
        const x = edge.build(C, a);
        wraps.add(x);
        return x;
      }
      if (C === Date) return dates.make(a);
      return noted(edge.build(C, a), a);
    },
    /** What is passed to a parent constructor, seen so that an error of your own kind keeps its message. */
    sa: (a) => superArgs = a,
    it: (x) => {
      if (edge.odd(x)) return x;
      const y = names4.it(x);
      return y === x ? edge.it(x) : y;
    },
    O: names4.made,
    nm: names4.name,
    gone: names4.gone,
    /** A template inside an eval: `tmpl` hands over its fixed pieces. */
    tmpl: (list2) => list2,
    X: (l, xs) => {
      const p = [];
      l.forEach((s, i2) => {
        p.push(s);
        if (i2 < xs.length) p.push(text(xs[i2]));
      });
      return p.some((x) => x instanceof N) ? cat(p) : p.join("");
    }
  };
  Object.assign(rt, { as: opts.name, ...createEval({ opts, stop, look: look3, count: () => {
    if (called2()) busy();
  }, compile: compileInner, call: (f, a, s) => rt.call(f, a, s), evaluated: edge.evaluated }) });
  function reread(el, k, v) {
    if (!v || !el.ownerDocument || !outputs.size) return v;
    const node = (x2, slot) => {
      const key = written5.get(x2)?.get(slot);
      return key === void 0 ? null : outputs.get(key)?.node;
    };
    const textOf = (x2) => node(x2, "text ") || (x2.parentNode.childNodes.length === 1 ? node(x2.parentNode, "text ") : null);
    const list2 = edge.order(k === "outerHTML" ? [el] : el.childNodes).filter((x2) => x2.nodeType === 3 || x2.nodeType === 1 && k !== "textContent")[Symbol.iterator](), walker = { nextNode: () => list2.next().value }, parts = [];
    let x, at2 = 0, i2 = 0, any = false;
    const put = (s, e, n) => {
      if (n && n.v === v.slice(s, e)) {
        parts.push(v.slice(at2, s), n);
        at2 = e;
        any = true;
      }
    };
    if (k === "textContent") {
      let p = 0;
      while (x = walker.nextNode()) {
        put(p, p + x.data.length, textOf(x));
        p += x.data.length;
      }
    } else {
      const toks = tokenize(v);
      while (x = walker.nextNode()) {
        const text2 = x.nodeType === 3;
        if (text2 && !x.data.trim()) continue;
        while (i2 < toks.length && !(text2 ? toks[i2].text && v.slice(toks[i2].s, toks[i2].e) === x.data : toks[i2].tag === x.localName.toLowerCase())) i2++;
        if (i2 === toks.length) break;
        const t = toks[i2++];
        if (text2) put(t.s, t.e, textOf(x));
        else for (const a of t.attrs) put(a.s, a.e, node(x, "attr " + a.name));
      }
    }
    return any ? cat([...parts, v.slice(at2)]) : v;
  }
  function start(onload) {
    wrote();
    ready.sort((a, b) => (a[0] !== "DOMContentLoaded") - (b[0] !== "DOMContentLoaded"));
    const E = G.Event || class {
      constructor(type) {
        this.type = type;
      }
    };
    for (let i2 = 0; i2 < ready.length; i2++) {
      const [type, f] = ready[i2], e = new E(type);
      if (typeof f === "function") f.call(G, e);
      else f?.handleEvent?.(e);
    }
    if (typeof onload === "function") onload.call(G, new E("load"));
  }
  const told = [];
  let pen = null;
  function paper(holder, doc, root3) {
    const early = (self, f, a, go) => phase.done || self !== doc ? f.apply(self, a.map((x) => u(text(x)))) : go();
    def(holder, "write writeln", (self, a, s, f, k) => early(self, f, a, () => {
      const t = cat([...a.map(text), k === "writeln" ? "\n" : ""]);
      pen ||= writer(root3);
      told.push([t, s]);
      pen.write(t.v);
    }));
    def(holder, "open close", (self, a, s, f, k) => a.length > 2 ? f.apply(self, a.map(u)) : early(self, f, a, () => k === "open" ? self : void 0));
  }
  if (G.Document && G.document?.body) paper(G.Document.prototype, G.document, opts.root || G.document.body);
  function wrote() {
    if (!told.length) return;
    const ends = [];
    let at2 = 0;
    for (const [t, s] of told) ends.push([at2 += t.v.length, s]);
    html(pen.nodes(), cat(told.map(([t]) => t)), (i2) => (ends.find(([e]) => i2 < e) || ends[ends.length - 1])[1], pen.made);
    told.length = 0;
  }
  const codes = /* @__PURE__ */ new Map();
  let inert;
  const decode = (c) => {
    if (!codes.has(c)) {
      inert ||= G.document.implementation.createHTMLDocument("").createElement("textarea");
      inert.innerHTML = c;
      codes.set(c, inert.value);
    }
    return codes.get(c);
  };
  function html(roots, s, site2, real2 = (x) => x) {
    if (!carries(s)) return;
    const toks = tokenize(s.v);
    let at2 = 0;
    for (const x of edge.order(roots)) {
      if (x.nodeType !== 1 && x.nodeType !== 3) continue;
      const text2 = x.nodeType === 3;
      if (text2 && !x.data.trim()) continue;
      let i2 = at2, said = null;
      const says2 = (t) => {
        const raw2 = s.v.slice(t.s, t.e);
        return raw2 === x.data ? said = slice(s, t.s, t.e) : raw2.length > x.data.length && raw2.includes("&") && (said = shownText(slice(s, t.s, t.e), x.data, decode));
      };
      while (i2 < toks.length && !(text2 ? toks[i2].text && says2(toks[i2]) : toks[i2].tag === x.localName.toLowerCase())) i2++;
      if (i2 === toks.length) continue;
      at2 = i2 + 1;
      const el = real2(x), from2 = typeof site2 === "function" ? site2(text2 ? toks[i2].s : toks[i2].at) : site2;
      if (!el || el !== x && written5.has(el)) continue;
      if (text2) record(from2, { kind: "text", el }, said);
      else for (const a of toks[i2].attrs) attr(el, a.name, slice(s, a.s, a.e), from2);
    }
  }
  return { rt, start, page: (doc) => {
    if (doc?.write?.root) paper(doc, doc, doc.write.root);
  }, phase, outputs, blind, ours, mine, special, record, timeOf: dates.timeOf, dispose: () => {
    while (cleanup.length) cleanup.pop()();
  } };
}
var styles = (text) => {
  const out = [], re = /([\w-]+)\s*:\s*([^;]*?)\s*(?:;|$)/g;
  let m;
  while ((m = re.exec(text)) && m[0]) {
    const s = m.index + m[0].indexOf(m[2], m[1].length + 1);
    out.push({ name: m[1].toLowerCase(), s, e: s + m[2].length });
  }
  return out;
};
function tokenize(h) {
  const out = [], tag = /<!--[\s\S]*?-->|<\/[^>]*>|<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let at2 = 0, m;
  const text = (s, e) => {
    if (h.slice(s, e).trim()) out.push({ text: true, s, e });
  };
  while (m = tag.exec(h)) {
    text(at2, m.index);
    at2 = tag.lastIndex;
    if (!m[1]) continue;
    const attrs = [], base = m.index + 1 + m[1].length, re = /([^\s=\/"'>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
    let a;
    while (a = re.exec(m[2])) {
      const v = a[2] ?? a[3] ?? a[4], q = a[4] === void 0 ? 1 : 0, e = base + re.lastIndex - q;
      attrs.push({ name: a[1].toLowerCase() === "viewbox" ? "viewBox" : a[1], s: e - v.length, e });
    }
    out.push({ tag: m[1].toLowerCase(), at: m.index, attrs });
  }
  text(at2, h.length);
  return out;
}

// src/faking.js
function fakes(c, root3) {
  if (c.kind === "number" && root3 && empty2(root3, c.leaf, c.lit.begins, kids)) return true;
  if (c.kind === "number" && c.lit.nil && c.from === 0) return true;
  if (c.kind !== "number" || !root3 || !unwritten(root3)) return false;
  if (c.leaf && isLetter(c.leaf)) return unwritten(root3, false, true);
  const { lit } = c;
  if (/^(step|given)$/.test(lit.tally?.sort)) return true;
  if (c.role === "formula" && countedFrom(root3, c.leaf, kids)) return false;
  if (c.role === "formula" || c.role === "loop") return true;
  if (c.inText) return false;
  if (lit.bare || lit.turns) return true;
  if (c.role === "data" && Math.abs(c.from) === 1 && !unwritten(root3, true)) return false;
  if ((lit.begins || c.role === "seed") && Number.isInteger(c.from) && Math.abs(c.from) <= 1) return true;
  return hidden(root3, c.leaf);
}
function hidden(root3, leaf) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (n === leaf || n.t === "lit" && n.id === leaf.id) return false;
    if (seen.has(n)) continue;
    seen.add(n);
    stack.push(...n.t === "op" && (n.op === "max" || n.op === "min") ? n.args.filter((a) => a.v === n.v) : kids(n));
  }
  return true;
}
function belongsToLost(parts, d) {
  if (d.s !== d.e || !d.mid) return false;
  const word = /[\p{L}\p{N}_]/u;
  let at2 = 0;
  for (const p of parts) {
    const a = at2, b = at2 += p.v.length;
    if (p.t !== "k" && !(p.num?.d >= LOST)) continue;
    if (b === d.s && word.test(p.v[p.v.length - 1]) && word.test(d.mid[0]) || a === d.s && word.test(p.v[0]) && word.test(d.mid[d.mid.length - 1])) return true;
  }
  return false;
}
var FN2 = /^(Arrow)?Function/;
var keyOf = (n) => n.type === "Identifier" || n.type === "PrivateIdentifier" ? n.name : n.type === "MemberExpression" ? keyOf(n.computed ? n.object : n.property) : void 0;
function scanStarts(ast, src, children3) {
  const grown = /* @__PURE__ */ new Set(), tested = /* @__PURE__ */ new Set(), text = (n) => src.slice(n.start, n.end);
  const names4 = (n) => {
    if (n.type === "Identifier") tested.add(n.name);
    children3(n).forEach(names4);
  };
  (function scan(n) {
    if (n.type === "UpdateExpression") grown.add(keyOf(n.argument));
    else if (n.type === "AssignmentExpression") {
      if (n.operator === "=" ? n.left.type === "Identifier" || n.left.type === "MemberExpression" && text(n.right).includes(text(n.left)) : !/^(&&|\|\||\?\?)=$/.test(n.operator)) grown.add(keyOf(n.left));
    } else if (n.type === "Property" && !n.computed && !n.shorthand && /^(Binary|Call)Expression$/.test(n.value.type) && text(n.value).includes("." + n.key.name)) grown.add(n.key.name);
    else if (/^(For|While|DoWhile)Statement$/.test(n.type) && n.test) names4(n.test);
    children3(n).forEach(scan);
  })(ast);
  grown.delete(void 0);
  return (p, direct, child) => {
    switch (p.type) {
      case "Property":
      case "PropertyDefinition":
        return { begins: grown.has(keyOf(p.key)) };
      case "VariableDeclarator":
        return { begins: grown.has(p.id.name), turns: direct && grown.has(p.id.name) && tested.has(p.id.name) };
      case "AssignmentExpression": {
        const k = keyOf(p.left);
        return p.operator === "=" ? { begins: grown.has(k), turns: direct && p.left.type === "Identifier" && tested.has(k) } : {};
      }
      case "AssignmentPattern":
        return { begins: direct };
      case "NewExpression":
        return { begins: direct };
      case "CallExpression":
        return { begins: direct || /^reduce(Right)?$/.test(p.callee.property?.name), nil: child === p.arguments[1] && /^reduce(Right)?$/.test(p.callee.property?.name) && !FN2.test(child.type), bare: direct && p.callee.type === "MemberExpression" && p.callee.object.name === "Math" && !/^(max|min)$/.test(p.callee.property.name) };
    }
    return {};
  };
}

// src/neutral.js
var FN3 = /Function(Declaration|Expression)$/;
var LOOP = /^(For|ForOf|ForIn|While|DoWhile)Statement$/;
var member2 = (n) => n.type === "MemberExpression";
var called = (n, on, names4) => n.type === "CallExpression" && member2(n.callee) && !n.callee.computed && names4.test(n.callee.property.name) && (!on || n.callee.object.name === on);
var number2 = (n) => n.type === "Literal" && /^(number|bigint)$/.test(typeof n.value) || n.type === "UnaryExpression" && n.argument.type === "Literal";
var inside2 = (a, b) => a.start >= b.start && a.end <= b.end;
var MANY2 = 20;
var made = (n) => FN3.test(n.type) ? n : n.type === "CallExpression" && FN3.test(n.callee.type) && n.callee.body.type === "BlockStatement" ? n.callee.body.body.flatMap((s) => s.type === "ReturnStatement" && s.argument && FN3.test(s.argument.type) ? [s.argument] : [])[0] : void 0;
function scanNeutral(ast, children3) {
  const fns = /* @__PURE__ */ new Map(), steps = [], spots2 = /* @__PURE__ */ new Map(), moved = /* @__PURE__ */ new Set(), turned = /* @__PURE__ */ new Set(), inits = /* @__PURE__ */ new Map(), uses2 = /* @__PURE__ */ new Map(), sets = [], path = [];
  const has = (n, f) => f(n) || children3(n).some((c) => has(c, f)), one = (n) => number2(n) && Number(n.value) === 1;
  (function scan(n) {
    const p = path[path.length - 1], home2 = () => path.findLast((q) => FN3.test(q.type)) || ast;
    if (n.type === "FunctionDeclaration" && n.id) fns.set(n.id.name, n);
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) {
      inits.set(n.id.name, inits.has(n.id.name) ? null : n.init);
      const f = made(n.init);
      if (f) fns.set(n.id.name, f);
    }
    const is = (x) => x.type === "Identifier" && x.name;
    const step2 = n.type === "UpdateExpression" ? is(n.argument) : n.type !== "AssignmentExpression" ? false : /^[-+]=$/.test(n.operator) && one(n.right) ? is(n.left) : n.operator === "=" && is(n.left) && n.right.type === "BinaryExpression" && /^[-+]$/.test(n.right.operator) && (one(n.right.right) && is(n.right.left) === is(n.left) || n.right.operator === "+" && one(n.right.left) && is(n.right.right) === is(n.left)) && is(n.left);
    if (step2) steps.push({ name: step2, loops: path.filter((q) => LOOP.test(q.type)) });
    const field = (x) => member2(x) && !x.computed && x.property.type === "Identifier" ? x.property.name : void 0;
    if (n.type === "UpdateExpression" && field(n.argument)) moved.add(n.argument.property.name);
    if (n.type === "AssignmentExpression" && field(n.left) && (n.operator !== "=" || !number2(n.right))) moved.add(n.left.property.name);
    if (member2(n) && n.computed) has(n.property, (x) => {
      if (field(x) && !spots2.has(field(x))) spots2.set(field(x), n);
      return x.type === "CallExpression";
    });
    if (n.type === "AssignmentExpression" && n.operator === "=" && is(n.left) && called(n.right, "Math", /^(max|min)$/) && n.right.arguments.some((a) => is(a) === is(n.left)) && path.some((q) => LOOP.test(q.type) || FN3.test(q.type))) turned.add(is(n.left));
    if (n.type === "AssignmentExpression" && n.operator === "=" && n.left.type === "ArrayPattern" && path.some((q) => LOOP.test(q.type))) {
      const all3 = n.left.elements.map((e) => e && is(e));
      for (const x of all3) if (x && has(n.right, (y) => y.type === "Identifier" && all3.includes(y.name))) turned.add(x);
    }
    if (n.type === "AssignmentExpression" && member2(n.left) && n.left.computed && n.left.object.type === "Identifier") sets.push({ name: n.left.object.name, right: n.right, fn: home2() });
    if (n.type === "Identifier" && p && !(p.type === "VariableDeclarator" && p.id === n) && !(member2(p) && !p.computed && p.property === n) && !(p.type === "Property" && !p.computed && p.key === n && !p.shorthand)) {
      const only = p.type === "MemberExpression" && p.object === n && (p.computed ? p.property.type !== "Literal" && !(path[path.length - 2]?.type === "AssignmentExpression" && path[path.length - 2].left === p) : p.property.name === "length") || called(p, "Object", /^(keys|hasOwn)$/) || p.type === "BinaryExpression" && p.operator === "in";
      uses2.set(n.name, (uses2.get(n.name) ?? true) && only);
    }
    path.push(n);
    children3(n).forEach(scan);
    path.pop();
  })(ast);
  const again2 = new Set([...fns].filter(([name, f]) => has(f.body, (x) => x.type === "CallExpression" && x.callee.type === "Identifier" && x.callee.name === name)).map(([, f]) => f));
  const nameOf = (f) => [...fns].find(([, g]) => g === f)?.[0];
  const deeper = (n, name, left2 = 4) => has(n, (x) => x.type === "Identifier" && (x.name === name || left2 > 0 && inits.get(x.name) && !FN3.test(inits.get(x.name).type) && deeper(inits.get(x.name), name, left2 - 1)));
  const memo2 = /* @__PURE__ */ new Map();
  for (const { name, right, fn } of sets) for (const f of again2) if ((f === fn || inside2(fn, f)) && deeper(right, nameOf(f))) memo2.set(name, nameOf(f));
  const answers = (f, but) => {
    let any = false;
    (function look3(n) {
      if (n.type === "ReturnStatement") {
        if (n !== but && n.argument && !(n.argument.type === "Literal") && !number2(n.argument) && !(n.argument.type === "Identifier" && /^(undefined|NaN|Infinity)$/.test(n.argument.name))) any = true;
      } else if (!FN3.test(n.type)) children3(n).forEach(look3);
    })(f.body);
    return any;
  };
  const folds = /* @__PURE__ */ new Map();
  for (const [name, f] of fns) for (let g = f, depth2 = 0; g && FN3.test(g.type); depth2++) {
    const names4 = g.params.map((p) => p.name);
    has(f.body, (x) => {
      if (called(x, null, /^reduce(Right)?$/) && x.arguments[1]?.type === "Identifier" && names4.includes(x.arguments[1].name)) folds.set(name + "/" + depth2 + "/" + names4.indexOf(x.arguments[1].name), true);
      return false;
    });
    const b = g.body;
    g = b.type !== "BlockStatement" ? b : b.body.length === 1 && b.body[0].type === "ReturnStatement" ? b.body[0].argument : null;
  }
  const guard = (path2, q, fn, v) => {
    const i2 = path2.indexOf(q), at2 = path2[i2 - 1]?.type === "BlockStatement" && path2[i2 - 1].body.length === 1 ? i2 - 1 : i2, up = path2[at2 - 1];
    if (!fn || up?.type !== "IfStatement" || path2.indexOf(fn) > at2 || !answers(fn, q)) return null;
    if (v === 1 && !(up.test.type === "BinaryExpression" && /^(===?|<=?)$/.test(up.test.operator) && (number2(up.test.right) || number2(up.test.left)) && [up.test.left, up.test.right].some((x) => x.type === "Identifier"))) return null;
    return { test: up.test, when: up.consequent === path2[at2] };
  };
  return (node, value, path2, named) => {
    const out = {}, p = path2[path2.length - 1], v = Number(value);
    if (!p) return out;
    if ((p.type === "BinaryExpression" && p.operator === "**" || p.type === "AssignmentExpression" && p.operator === "**=") && p.right === node || called(p, "Math", /^pow$/) && p.arguments[1] === node) out.exponent = true;
    let i2 = path2.length - 1, child = node;
    while (i2 >= 0 && (/^(Array|Object)Expression$|^Property$/.test(path2[i2].type) || path2[i2].type === "ConditionalExpression" && path2[i2].test !== child)) child = path2[i2--];
    const q = path2[i2] || p, fn = path2.findLast((q2) => FN3.test(q2.type));
    if (q.type === "ReturnStatement" || q.type === "ArrowFunctionExpression" && q.body === child) out.back = true;
    if (q.type === "VariableDeclarator" && child !== node && child.type !== "ConditionalExpression" && q.id.type === "Identifier") {
      const all3 = child.type === "ArrayExpression" ? child.elements : child.type === "ObjectExpression" ? child.properties.map((x) => x.value) : [];
      if (all3.length >= MANY2 && all3.every((x) => x && number2(x)) && uses2.get(q.id.name)) out.soft = { why: "entry", name: q.id.name, many: all3.length };
    }
    if (v !== 0 && v !== 1) return out;
    const soft = (why2, at2, more) => {
      out.soft = { why: why2, at: at2 && [at2.start, at2.end], ...more };
    };
    if (out.back && again2.has(fn) && (q !== fn || child.type === "ConditionalExpression") && path2.slice(path2.indexOf(fn)).some((x) => /^(If|Switch)Statement$|^ConditionalExpression$/.test(x.type))) soft("bottom", null, { name: nameOf(fn) });
    else if (q.type === "VariableDeclarator" && memo2.has(q.id.name) && child !== node) soft("memo", null, { name: memo2.get(q.id.name) });
    else if (v === 0 && p.type === "ConditionalExpression" && p.test !== node && !number2(p.consequent === node ? p.alternate : p.consequent)) soft("other", p.test, { when: p.consequent === node });
    else if (q.type === "ReturnStatement" && child === node && guard(path2, q, fn, v)) {
      const { test, when } = guard(path2, q, fn, v);
      soft("other", test, { when });
    } else if (called(p, "Math", /^(max|min)$/) && p.arguments.includes(node) && (v === 0 || p.callee.property.name === "min") && p.arguments.some((a) => a !== node && named(a))) soft("floor", p, { least: p.callee.property.name === "max" });
    else if (q.type === "CallExpression" && q.callee !== child) {
      let f = q.callee, depth2 = 0;
      while (f.type === "CallExpression") {
        f = f.callee;
        depth2++;
      }
      if (f.type === "Identifier" && folds.has(f.name + "/" + depth2 + "/" + q.arguments.indexOf(child))) soft("fold", null, { name: f.name });
    } else if (q.type === "VariableDeclarator" && q.id.type === "ArrayPattern" && p === q.init && p.type === "ArrayExpression" && turned.has(q.id.elements[p.elements.indexOf(node)]?.name)) soft("start", null, { name: q.id.elements[p.elements.indexOf(node)].name });
    else if (q.type === "VariableDeclarator" && child === node && turned.has(q.id.name)) soft("start", null, { name: q.id.name });
    else if (v === 0 && child === node && q.type === "AssignmentExpression" && q.operator === "=" && member2(q.left) && !q.left.computed && moved.has(q.left.property.name) && spots2.has(q.left.property.name)) soft("spot", spots2.get(q.left.property.name).object, { name: q.left.property.name });
    else if (child === node && (q.type === "VariableDeclarator" && q.id.type === "Identifier" || q.type === "AssignmentExpression" && q.operator === "=" && q.left.type === "Identifier")) {
      const name = (q.id || q.left).name, scope = fn || ast;
      if (!path2.some((x) => x.type === "ForStatement" && x.init && inside2(node, x.init)) && steps.some((s) => s.name === name && s.loops.some((l) => inside2(l, scope) && !inside2(node, l)))) soft("counter", null, { name });
    }
    return out;
  };
}

// src/wholly.js
var FN4 = /Function(Declaration|Expression)$/;
var BITS = /^(%|&|\||\^|<<|>>>?)$/;
var member3 = (n) => n.type === "MemberExpression";
var COUNTS = /^(repeat|charAt|charCodeAt|codePointAt|at|slice|splice|substring|substr|padStart|padEnd|toFixed|toPrecision)$/;
var whole = (n) => n?.type === "Literal" ? !/\./.test(n.raw) && (Number.isInteger(n.value) || typeof n.value === "bigint") : n?.type === "UnaryExpression" && /^[-+]$/.test(n.operator) && whole(n.argument);
function scanWhole(ast, children3) {
  const fns = /* @__PURE__ */ new Map(), params = (f) => f.params.map((p) => p.type === "AssignmentPattern" ? p.left.name : p.name);
  const each = (n, f) => {
    f(n);
    for (const c of children3(n)) each(c, f);
  };
  each(ast, (n) => {
    if (n.type === "FunctionDeclaration" && n.id) fns.set(n.id.name, n);
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init && FN4.test(n.init.type)) fns.set(n.id.name, n.init);
  });
  const rounds2 = (n) => /^(\||\^|>>>?|<<)$/.test(n.operator) && n.right.type === "Literal" && n.right.value === 0;
  const step2 = (n) => n?.type === "UpdateExpression" || n?.type === "AssignmentExpression" && /^([-+*]|<<|>>>?)=$/.test(n.operator) && whole(n.right) || n?.type === "SequenceExpression" && n.expressions.some(step2);
  const parts = (n) => n.type === "Identifier" ? [n.name] : n.type === "BinaryExpression" && /^([-+*%&|^]|<<|>>>?)$/.test(n.operator) || n.type === "UnaryExpression" && /^[-+]$/.test(n.operator) ? children3(n).flatMap(parts) : [];
  function* spots2(scope) {
    const list2 = [];
    each(scope, (n) => list2.push(n));
    for (const n of list2) {
      if (n.type === "ForStatement" && step2(n.update) && n.test) {
        const t = [];
        each(n.test, (c) => {
          if (c.type === "BinaryExpression" && /^[<>]=?$/.test(c.operator)) t.push(c.left, c.right);
        });
        yield* t;
      } else if (member3(n) && n.computed) yield n.property;
      else if ((n.type === "BinaryExpression" && BITS.test(n.operator) || n.type === "AssignmentExpression" && BITS.test(n.operator.slice(0, -1))) && !rounds2(n)) {
        yield n.left;
        yield n.right;
      } else if (/^(Call|New)Expression$/.test(n.type)) {
        if (/^(BigInt|Array)$/.test(n.callee.name) && n.arguments.length === 1) yield n.arguments[0];
        else if (member3(n.callee) && !n.callee.computed && COUNTS.test(n.callee.property.name)) yield* n.arguments;
      }
    }
  }
  const used = /* @__PURE__ */ new Map();
  for (const f of [ast, ...fns.values()]) used.set(f, new Set([...spots2(f)].flatMap(parts)));
  const calls3 = new Map([ast, ...fns.values()].map((f) => {
    const l = [];
    each(f, (n) => {
      if (n.type === "CallExpression" && n.callee.type === "Identifier" && fns.has(n.callee.name)) l.push(n);
    });
    return [f, l];
  }));
  for (let more = true, left2 = 5; more && left2--; ) {
    more = false;
    for (const [f, l] of calls3) for (const c of l) {
      const g = fns.get(c.callee.name), own4 = params(g);
      c.arguments.forEach((a, i2) => {
        if (used.get(g).has(own4[i2])) {
          for (const x of parts(a)) if (!used.get(f).has(x)) {
            used.get(f).add(x);
            more = true;
          }
        }
      });
    }
  }
  const places = new Set(spots2(ast));
  return (node, value, path) => {
    if (!whole(node)) return void 0;
    let i2 = path.length - 1, child = node;
    while (i2 >= 0 && !places.has(child) && path[i2].type === "BinaryExpression" && /^[-+*]$/.test(path[i2].operator)) child = path[i2--];
    const p = path[i2];
    if (!p) return void 0;
    if (places.has(child)) return "use";
    if (p.type === "CallExpression" && p.callee.type === "Identifier" && fns.has(p.callee.name)) {
      const g = fns.get(p.callee.name);
      const own4 = params(g);
      if (used.get(g).has(own4[p.arguments.indexOf(child)])) return "use";
      return p.arguments.length > 1 && p.arguments.every(whole) && own4.some((x) => used.get(g).has(x)) ? "with" : void 0;
    }
    if (p.type === "VariableDeclarator" && p.id.type === "Identifier") {
      const f = path.findLast((q) => used.has(q)) || ast;
      if (used.get(f).has(p.id.name)) return "use";
    }
    if (p.type !== "ArrayExpression") return void 0;
    const up = path[i2 - 1], rows = up?.type === "ArrayExpression" ? up.elements.filter((e) => e?.type === "ArrayExpression").flatMap((e) => e.elements) : p.elements;
    return rows.length > 2 && rows.every(whole) ? "list" : void 0;
  };
}
function pure(root3, leaf) {
  const p = plan(root3, leaf), seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n) || n === leaf || !p.isDep(n) || n.t === "lit") continue;
    seen.add(n);
    if (n.t !== "op" || !/^([-+*]|neg|max|min)$/.test(n.op)) return false;
    stack.push(...kids(n));
  }
  return true;
}
function halved(root3, leaf) {
  const seen = /* @__PURE__ */ new Map(), is = (n) => n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id, stack = [[root3, 0]];
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top, below = kids(n);
    if (seen.has(n) || is(n)) {
      if (!seen.has(n)) seen.set(n, 1);
      stack.pop();
      continue;
    }
    if (i2 < below.length) {
      top[1]++;
      if (!seen.has(below[i2])) stack.push([below[i2], 0]);
      continue;
    }
    const from2 = below.filter((k) => seen.get(k));
    stack.pop();
    seen.set(n, !from2.length ? 0 : from2.some((k) => seen.get(k) === 2) || n.t === "op" && (BITS.test(n.op) || /^(clz32|imul)$/.test(n.op)) && !(n.args.length === 2 && /^[|^<>]/.test(n.op) && n.args[1].v === 0) && from2.some((k) => Number.isInteger(k.v)) ? 2 : 1);
  }
  return seen.get(root3) === 2;
}

// src/honest.js
var MATH = /^(\+|-|\*|\/|%|\*\*|<<|>>|>>>|&|\||\^)$/;
var TABLE = /0123456789|abcdefghijklmnopqrstuvwxyz/i;
var inOrder = (t) => (/^\d{5,}$/.test(t) || /^([a-z]{10,}|[A-Z]{10,})$/.test(t)) && [...t].every((c, i2) => !i2 || c > t[i2 - 1]);
var table = (t) => inOrder(t) || TABLE.test(t) && /^[\w+/=.-]+$/.test(t) && new Set(t).size === t.length;
var FN5 = /Function(Declaration|Expression)$/;
var member4 = (n) => n.type === "MemberExpression";
var owner = (n) => member4(n) ? owner(n.object) : n.type === "Identifier" ? n.name : void 0;
function scanTables(ast, children3) {
  const made2 = /* @__PURE__ */ new Map(), sets = [], out = /* @__PURE__ */ new Set(), has = (n, name) => n.type === "Identifier" && n.name === name || children3(n).some((c) => has(c, name));
  (function scan(n) {
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) made2.set(n.id.name, n.init);
    if (n.type === "AssignmentExpression" && member4(n.left) && n.left.computed && owner(n.left)) sets.push([owner(n.left), n.right]);
    children3(n).forEach(scan);
  })(ast);
  for (const [name, right] of sets) if (has(right.type === "Identifier" && made2.get(right.name) || right, name)) out.add(name);
  return out;
}
function scanPlaces(ast, children3) {
  const tables = scanTables(ast, children3), neutral = scanNeutral(ast, children3);
  const named = (n) => member4(n) && !n.computed && /^(Math|Number)$/.test(n.object.name) ? false : n.type === "Identifier" ? !/^(Infinity|NaN|undefined|Math|Number)$/.test(n.name) : children3(n).some(named);
  return (node, value, path) => {
    const p = path[path.length - 1], out = /^(number|bigint)$/.test(typeof value) ? neutral(node, value, path, named) : {};
    if (!p) return out;
    if (p.type === "AssignmentExpression" && p.operator !== "=") out.grows = true;
    if (p.type === "LogicalExpression" && p.operator !== "&&" && p.right === node && (value === 0 || value === "")) out.never = "blank";
    else if (typeof value !== "number") return out;
    else if (p.type === "CallExpression" && Math.abs(value) <= 1 && Number.isInteger(value) && p.arguments[1] === node && member4(p.callee) && /^reduce(Right)?$/.test(p.callee.property.name)) out.never = "first";
    else if (value === 0 && p.type === "AssignmentExpression" && p.operator === "=" && member4(p.left) && p.left.computed && tables.has(owner(p.left))) out.never = "base";
    for (let i2 = path.length - 1, child = node; i2 >= 0; child = path[i2--]) {
      const q = path[i2];
      if (q.type === "UnaryExpression") continue;
      if (q.type !== "BinaryExpression" || !MATH.test(q.operator)) break;
      if (named(q.left === child ? q.right : q.left)) {
        out.works = !(q.operator === "-" && q.left === node && Math.abs(value) > 1);
        break;
      }
    }
    if (!Number.isInteger(value) && String(value).replace(/e.*|^-?0?\.0*|\D/g, "").length >= 14 && path.some((q) => FN5.test(q.type)) && !path.some((q) => q.type === "Property")) out.works = true;
    return out;
  };
}
function within3(root3, f, stop) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (f(n)) return true;
    if (!stop?.(n)) stack.push(...kids(n));
  }
  return false;
}
function rest(root3) {
  if (typeof root3.v !== "number" || !root3.v || Math.abs(root3.v) > 1e-12) return false;
  return within3(root3, (x) => x.t === "op" && x.v !== 0 && (/^[-+]$/.test(x.op) && x.args.length === 2 && Math.abs(x.v) < 1e-14 * Math.abs(x.args[0].v) || x.op === "*" && x.args.some((a) => /^(k|origin)$/.test(a.t) && a.v && Math.abs(a.v) < 1e-15 && a.v !== Number.EPSILON && a.v !== Number.MIN_VALUE) || /^(sin|cos|tan)$/.test(x.op) && Math.abs(x.args[0].v) > 1 && Math.abs(x.v) < 4e-16 * Math.abs(x.args[0].v)));
}
function never(c, root3) {
  const { lit } = c;
  if (typeof lit.value === "string" && table(lit.value) && within3(root3, (n) => n.t === "sub" && n.v.length === 1 && textSource(n)?.id === lit.id)) return "table";
  if (lit.never && !(lit.never === "first" && c.from !== lit.value)) return lit.never;
  if (typeof lit.value === "string" && /(^|[^\p{L}\p{N}])0[xob]$/iu.test(lit.value) && /\d[xob]$/i.test(c.to) && !/(^|\D)0[xob]$/i.test(c.to) && root3) {
    const parts = flat(root3), i2 = parts.findIndex((p) => p.t === "lit" && p.id === lit.id);
    if (/^[\da-f]/i.test(parts[i2 + 1]?.v)) return "prefix";
  }
  const split2 = c.kind === "number" && Number.isInteger(c.from) && !Number.isInteger(c.to) && typeof c.to === "number", little = split2 && Math.abs(c.to - c.from);
  if (split2 && lit.exponent) return "power";
  if (split2 && lit.back && little <= 1e-9 * Math.max(1, Math.abs(c.from))) return "noise";
  if (c.kind !== "number" || !c.leaf || !c.goal || c.goal === c.leaf) return null;
  const was = c.goal.v, now2 = replay(c.goal, c.leaf, c.to);
  if (rest(c.goal) && (Math.abs(now2) < 1e-9 || Math.abs(c.to) > 1e6 * Math.max(1, Math.abs(c.from)))) return "rest";
  if (split2 && little <= 1e-6 && Number.isInteger(was) && Number.isInteger(now2) && Math.abs(now2 - was) >= 1) return "dust";
  return typeof was === "number" && typeof now2 === "number" && !Number.isInteger(was) && Math.abs(now2 - was) < 5e-14 * Math.abs(was) && Math.abs(c.to - c.from) * Math.abs(was) > 100 * Math.abs(now2 - was) * Math.abs(c.from) ? "noise" : null;
}
function works(c, root3) {
  if (c.kind !== "number" || !c.lit.works || c.inText || !within3(c.goal || root3, (n) => n.t === "op")) return false;
  const goesIn = c.goal ? leaves(c.goal).filter((l) => l !== c.leaf && l.id !== c.lit.id) : [];
  return !goesIn.length || !goesIn.every((l) => within3(root3, (n) => n !== c.goal && (n === l || n.t === "lit" && n.id === l.id), (n) => n.t === "op" || n === c.goal));
}
var nearly = (x) => typeof x === "number" && Math.abs(x - Math.round(x)) <= 1e-9 * Math.max(1, Math.abs(x));
function onlyPicked(c, root3) {
  if (works(c, root3)) return { why: "works" };
  if (c.kind !== "number" || c.inText) return null;
  const { soft } = c.lit, whole2 = c.goal || root3, sums = () => within3(whole2, (n) => n.t === "op");
  if (soft && (!/^(entry|start)$/.test(soft.why) || sums())) return soft;
  if (c.lit.tally?.sort === "once") return { why: "works" };
  if (Number.isInteger(c.from) && !Number.isInteger(c.to) && typeof c.to === "number" && Number.isInteger(c.goal?.v) && nearly(replay(c.goal, c.leaf, c.to))) {
    if (c.lit.whole === "use" || halved(c.goal, c.leaf)) return { why: "whole", to: String(c.to) };
    if ((c.lit.whole === "with" || c.lit.whole === "list" && pure(c.goal, c.leaf)) && (String(c.to).split(".")[1] || "").length > 3) return { why: "list", to: String(c.to) };
  }
  if (c.from === 1 && !Number.isInteger(c.to) && String(c.to).length > 11 && c.goal && Number.isInteger(c.goal.v) && Number.isInteger(replay(c.goal, c.leaf, c.to)) && sums() && !within3(c.goal, (n) => n.t === "op" && n.op !== "+" || n.t === "fn")) return { why: "split", to: String(c.to) };
  return null;
}
var says = {
  blank: (code2) => `This is ${code2}, which stands for \u201Cnothing here\u201D. The number or text you want has to come from what goes in.`,
  first: (code2) => `Nothing was added up here, so this is only ${code2}, which the sum begins from. It changes when there is something to add.`,
  base: (code2) => `The only change Backwrite found for this is to ${code2}, the empty start that everything after it builds on.`,
  table: (code2) => `This letter is looked up in ${code2}, a table of letters or digits. Changing it there would break the table.`,
  noise: () => "Only the last digits would change, and those come from rounding, not from a number someone chose.",
  dust: (code2) => `The only change Backwrite found for this is to ${code2}, moving it by next to nothing. It only works because the answer is rounded.`,
  power: (code2) => `The only change Backwrite found for this is to ${code2}, making a fraction of a whole power. That is part of how the answer is worked out, not something that goes in.`,
  prefix: (code2) => `${code2} says that a number in another notation follows, such as hexadecimal. It only means that with a 0.`,
  other: (code2, o, quote2) => `The only change Backwrite found for this is to ${code2}, which is used when ${quote2(o.at)} is ${o.when}. It would then show up wherever that is so.`,
  floor: (code2, o, quote2) => `The only change Backwrite found for this is to ${code2} in ${quote2(o.at)}, which is there to keep it from going ${o.least ? "below" : "above"} that.`,
  counter: (code2, o) => `The only change Backwrite found for this is to ${code2}, where \`${o.name}\` starts to count. Everything counted after it would move as well.`,
  fold: (code2, o) => `The only change Backwrite found for this is to ${code2}, which \`${o.name}\` begins from. What you want has to come from what is added to it.`,
  bottom: (code2, o) => `The only change Backwrite found for this is to ${code2}, where \`${o.name}\` stops calling itself. All its other answers are built on that.`,
  memo: (code2, o) => `The only change Backwrite found for this is to ${code2}, which \`${o.name}\` begins from. All its other answers are built on that.`,
  entry: (code2, o) => `The only change Backwrite found for this is to ${code2}, one of the ${o.many} numbers in \`${o.name}\`. The code only looks things up in that table.`,
  split: (code2, o) => `The only change Backwrite found for this is to ${code2}, making it ${o.to}, a fraction that happens to come out right.`,
  whole: (code2, o) => `The only change Backwrite found for this is to ${code2}, making it ${o.to}, but the code uses it where only whole numbers make sense.`,
  list: (code2, o) => `The only change Backwrite found for this is to ${code2}, making it ${o.to}, but it stands among whole numbers.`,
  start: (code2, o) => `The only change Backwrite found for this is to ${code2}, which \`${o.name}\` begins from. Everything the loop makes of it is built on that.`,
  spot: (code2, o, quote2) => `The only change Backwrite found for this is to ${code2}, where \`${o.name}\` starts as a place in ${quote2(o.at)}. Everything read from there would move as well.`,
  loop: (code2, o) => `This is ${code2}, where the loop starts to count \`${o.name}\`. Changing it would change everything the loop does.`,
  rest: () => "This is as good as 0, so its digits look like what rounding left over, not like something to change.",
  works: (code2) => `The only change Backwrite found for this is to ${code2}, which is part of how the answer is worked out, not something that goes in.`
};

// src/once.js
var FN6 = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/;
var LOOP2 = /^(For|ForOf|ForIn|While|DoWhile)Statement$/;
var simple = (n) => n?.type === "Identifier";
var names3 = (n) => !n ? [] : n.type === "Identifier" ? [n.name] : n.type === "ObjectPattern" ? n.properties.flatMap((p) => names3(p.value || p)) : n.type === "ArrayPattern" ? n.elements.flatMap(names3) : n.type === "AssignmentPattern" ? names3(n.left) : n.type === "RestElement" ? names3(n.argument) : [];
function scanOnce(ast, children3) {
  const found = /* @__PURE__ */ new Set(), frames = [];
  const lets = (list2) => list2.flatMap((s) => s.type === "VariableDeclaration" && s.kind !== "var" ? s.declarations.flatMap((d) => names3(d.id)) : s.type === "ClassDeclaration" || s.type === "FunctionDeclaration" ? names3(s.id) : []);
  const vars = (n) => (n.type === "VariableDeclaration" && n.kind === "var" ? n.declarations.flatMap((d) => names3(d.id)) : []).concat(children3(n).filter((c) => !FN6.test(c.type) && c.type !== "ClassBody").flatMap(vars));
  const inside5 = (kind, list2, go) => {
    frames.push({ kind, names: new Set(list2) });
    go();
    frames.pop();
  };
  const single2 = (name) => {
    for (let i2 = frames.length - 1; i2 >= 0; i2--) {
      const f = frames[i2];
      if (f.names.has(name) || !i2) return true;
      if (f.kind) return false;
    }
    return false;
  };
  function walk3(n) {
    const target = n.type === "UpdateExpression" ? n.argument : n.type === "AssignmentExpression" ? n.left : null;
    if (simple(target) && single2(target.name)) found.add(n);
    const all3 = (list2) => list2.filter(Boolean).forEach(walk3);
    if (FN6.test(n.type)) return inside5("function", [...n.params.flatMap(names3), ...vars(n.body)], () => all3([...n.params, n.body]));
    if (n.type === "ForStatement") return inside5(null, n.init?.type === "VariableDeclaration" ? lets([n.init]) : [], () => {
      all3([n.init]);
      inside5("loop", [], () => all3([n.test, n.update, n.body]));
    });
    if (n.type === "ForOfStatement" || n.type === "ForInStatement") {
      all3([n.right]);
      return inside5("loop", n.left.type === "VariableDeclaration" ? lets([n.left]) : [], () => all3([n.left, n.body]));
    }
    if (LOOP2.test(n.type)) return inside5("loop", [], () => all3([n.test, n.body]));
    if (n.type === "BlockStatement" || n.type === "SwitchStatement") return inside5(null, lets(n.body || n.cases.flatMap((c) => c.consequent)), () => all3(children3(n)));
    all3(children3(n));
  }
  frames.push({ kind: "function", names: /* @__PURE__ */ new Set() });
  walk3(ast);
  return found;
}

// src/compile.js
var MARK = "/*backwrite*/";
var STRICT = MARK + "/*strict*/";
var nameFor = (src) => {
  let t = "__t";
  while (src.includes(t)) t += "_";
  return t;
};
var Inner = class extends Parser {
  get allowNewDotTarget() {
    return true;
  }
  get allowDirectSuper() {
    return true;
  }
};
var FN7 = /* @__PURE__ */ new Set(["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"]);
var SKIP = /* @__PURE__ */ new Set(["type", "start", "end", "loc", "range", "raw", "regex", "bigint", "value_"]);
var COMPARES = /^([!=]==?|[<>]=?|in|instanceof)$/;
var checks = (n) => n.type === "BinaryExpression" && COMPARES.test(n.operator) || n.type === "LogicalExpression" || n.type === "UnaryExpression" && n.operator === "!";
function children(node) {
  const out = [];
  for (const k in node) {
    if (SKIP.has(k)) continue;
    const v = node[k];
    if (Array.isArray(v)) {
      for (const c of v) if (c && typeof c.type === "string") out.push(c);
    } else if (v && typeof v.type === "string") out.push(v);
  }
  return out;
}
var isNum = (n) => n.type === "Literal" && (typeof n.value === "number" || typeof n.value === "bigint");
var isStr = (n) => n.type === "Literal" && typeof n.value === "string";
var isNeg = (n) => n.type === "UnaryExpression" && n.operator === "-" && isNum(n.argument);
var wholeOf = (n, src) => [n.start + (n.static ? /^static(\s|\/\*[^]*?\*\/|\/\/.*)*/.exec(src.slice(n.start, n.end))[0].length : 0), n.end];
function annotate(ast, src, once2) {
  const whole2 = /* @__PURE__ */ new Map(), method = (n) => n.type === "MethodDefinition" || n.type === "Property" && (n.method || n.kind !== "init");
  const lits = [], byNode = /* @__PURE__ */ new Map(), reassigned = /* @__PURE__ */ new Set(), names4 = [];
  (function scan(n) {
    if (n.type === "AssignmentExpression" && n.left.type === "Identifier") reassigned.add(n.left.name);
    if (n.type === "UpdateExpression" && n.argument.type === "Identifier") reassigned.add(n.argument.name);
    children(n).forEach(scan);
  })(ast);
  const path = [], says2 = scanStarts(ast, src, children), tallies = scanTallies(ast, src, children, once2), places = scanPlaces(ast, children), wholly = scanWhole(ast, children);
  function describe(node) {
    let role = null, label2 = "", begins = false, turns = false, bare2 = false, nil = false;
    let child = node;
    for (let i2 = path.length - 1; i2 >= 0; i2--) {
      const p = path[i2], s = says2(p, child === node, child);
      nil ||= !!s.nil && (child === node || begins);
      begins ||= !!s.begins;
      turns ||= !!s.turns;
      bare2 ||= !!s.bare;
      if (p.type === "ArrayExpression") {
        role ??= "data";
        label2 = `[${p.elements.indexOf(child)}]` + label2;
      } else if (p.type === "ObjectExpression") {
      } else if (p.type === "Property" || p.type === "PropertyDefinition") {
        role ??= path.some((q) => q.type === "ArrayExpression") || path.filter((q) => q.type === "ObjectExpression").length > 1 ? "data" : "setting";
        const k = p.key.name ?? p.key.value;
        label2 = "." + k + label2;
      } else if (p.type === "VariableDeclarator") {
        const loop = path.find((q) => q.type === "ForStatement" && q.init?.type === "VariableDeclaration" && q.init.declarations.includes(p));
        if (loop) role = "loop";
        role ??= p.id.type === "Identifier" && reassigned.has(p.id.name) ? "seed" : "named";
        label2 = (p.id.name || "") + label2;
        break;
      } else if (p.type === "AssignmentPattern") {
        role ??= "named";
        label2 = (p.left.name || "") + label2;
        break;
      } else if (p.type === "AssignmentExpression" && p.right === child) {
        role ??= "named";
        label2 = src.slice(p.left.start, p.left.end) + label2;
        break;
      } else if (p.type === "CallExpression" || p.type === "NewExpression") {
        role ??= "arg";
        if (label2) label2 = src.slice(p.callee.start, Math.min(p.callee.end, p.callee.start + 24)) + "(\u2026)" + label2;
        break;
      } else {
        role ??= "formula";
        if (label2) break;
        else break;
      }
      child = p;
    }
    return { role: role || "formula", label: label2.replace(/^\./, ""), begins, turns, bare: bare2, nil };
  }
  function add(node, kind, value, start, end) {
    const d = describe(node), parent = path[path.length - 1];
    const lit = { id: lits.length, kind, value, start, end, raw: src.slice(start, end), ...d, ...places(node, value, path), tally: tallies.get(node), whole: kind === "num" ? wholly(node, value, path) : void 0, tight: !!parent && (parent.type === "BinaryExpression" || parent.type === "UnaryExpression" || parent.type === "MemberExpression") };
    lits.push(lit);
    byNode.set(node, lit);
  }
  ;
  (function walk3(n, parent) {
    if (n.directive) return;
    if (method(n)) whole2.set(n.value, wholeOf(n, src));
    if (n.type === "ClassBody") whole2.set(n, [parent.start, parent.end]);
    if (isNeg(n)) return add(n, "num", -n.argument.value, n.start, n.end);
    if (isNum(n)) return add(n, "num", n.value, n.start, n.end);
    if (isStr(n)) return add(n, "str", n.value, n.start, n.end);
    if (n.type === "TemplateElement") return add(n, "tpl", n.value.cooked, n.start, n.end);
    path.push(n);
    for (const c of children(n)) {
      if (n.type === "Property" && parent.type === "ObjectExpression" && c === n.key && !n.computed && (n.shorthand || n.method || (c.name ?? c.value) !== "__proto__")) names4.push([c, { kind: "key", value: String(c.name ?? c.value), start: c.start, end: c.end, raw: src.slice(c.start, c.end), short: n.shorthand, ...describe(c) }]);
      if ((n.type === "Property" || n.type === "PropertyDefinition" || n.type === "MethodDefinition") && c === n.key && !n.computed) continue;
      if (n.type === "Property" && n.shorthand && c === n.key) continue;
      walk3(c, n);
    }
    path.pop();
  })(ast, null);
  const nameIds = new Map(names4.map(([node, l]) => [node, lits.push({ id: lits.length, ...l }) - 1]));
  return { lits, byNode, nameIds, whole: whole2 };
}
function unwritten2(ast, src) {
  const whole2 = /* @__PURE__ */ new Map();
  (function walk3(n, parent) {
    if (n.type === "MethodDefinition" || n.type === "Property" && (n.method || n.kind !== "init")) whole2.set(n.value, wholeOf(n, src));
    if (n.type === "ClassBody") whole2.set(n, [parent.start, parent.end]);
    for (const c of children(n)) walk3(c, n);
  })(ast, null);
  return { lits: [], byNode: /* @__PURE__ */ new Map(), nameIds: /* @__PURE__ */ new Map(), whole: whole2 };
}
function compile(src, explain = false, page = null) {
  return make2(src, explain, page, null);
}
var compileInner = (src, at2) => make2(src, false, null, at2);
function make2(src, explain, page, inner) {
  const T = inner ? inner.name : nameFor(src);
  let ast;
  try {
    ast = inner ? new Inner({ ecmaVersion: "latest", sourceType: "script", strict: inner.strict, allowSuperOutsideMethod: true, checkPrivateFields: false, allowHashBang: true }, src).parse() : parse3(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: true });
  } catch (e) {
    if (/'import' and 'export'/.test(e.message)) e.message = "import and export are not supported yet. Paste a plain script.";
    throw e;
  }
  const once2 = scanOnce(ast, children);
  const { lits, byNode, nameIds, whole: whole2 } = inner ? unwritten2(ast, src) : annotate(ast, src, once2), here = home(src);
  const note2 = (n) => noteFor(here, ...whole2.get(n) || [n.start, n.end]);
  const named = /\b(?:keys|entries|ownKeys|getOwnPropertyNames|in)\b/.test(src);
  const sites = inner ? inner.sites : [], marks = [];
  const own4 = ast.body.some((s) => s.directive === "use strict");
  let temps = [], tempN = inner ? inner.from : 0, strict = own4 || !!inner?.strict, parent = inner?.parent ?? null, gives = null, special = null;
  const temp = () => {
    const t = T + ++tempN;
    temps.push(t);
    return t;
  };
  const spots2 = (n) => ({ start: n.start, end: n.end, ...n.type === "CallExpression" && { of: [n.callee.start, n.callee.end], ...n.callee.object && { on: [n.callee.object.start, n.callee.object.end] }, ...n.arguments[0] && { arg: [n.arguments[0].start, n.arguments[0].end] } } });
  const site2 = (n) => {
    sites.push(inner ? { ...inner.call, strict, text: { src, ...spots2(n) } } : { ...spots2(n), strict });
    return sites.length - 1;
  };
  let valued = !!inner;
  const mark2 = (n, extra2) => explain ? "," + (marks.push({ start: n.start, end: n.end, ...extra2 }) - 1) : "";
  const member6 = (n) => mark2(n, { of: [n.object.start, n.object.end] });
  const decl = (list2) => list2.length ? `let ${list2.join(",")};` : "";
  function splice2(node, reps, from2 = node.start, to = node.end) {
    reps.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let out = "", at2 = from2;
    for (const [s, e, text] of reps) {
      out += src.slice(at2, s);
      if (/[\w$]$/.test(out) && /^[\w$]/.test(text) && !/[\w$]/.test(src[s] || "")) out += " ";
      out += text;
      at2 = e;
    }
    return out + src.slice(at2, to);
  }
  const rep = (n, text) => [n.start, n.end, text];
  const generic = (n, list2 = children(n)) => splice2(n, list2.map((c) => rep(c, gen(c))));
  function pattern(n) {
    switch (n.type) {
      case "AssignmentPattern":
        return splice2(n, [rep(n.left, pattern(n.left)), rep(n.right, gen(n.right))]);
      case "ObjectPattern":
        return splice2(n, n.properties.map((p) => rep(p, pattern(p))));
      case "Property": {
        if (n.shorthand) return pattern(n.value);
        const r = [rep(n.value, pattern(n.value))];
        if (n.computed) r.push(rep(n.key, `${T}.u(${gen(n.key)})`));
        return splice2(n, r);
      }
      case "ArrayPattern":
        return splice2(n, n.elements.filter(Boolean).map((p) => rep(p, pattern(p))));
      case "RestElement":
        return splice2(n, [rep(n.argument, pattern(n.argument))]);
      case "MemberExpression":
        return splice2(n, [rep(n.object, gen(n.object)), ...n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : []]);
      default:
        return src.slice(n.start, n.end);
    }
  }
  function fn(n) {
    const outer = temps, was = [strict, gives, valued];
    valued = false;
    strict ||= n.body.type === "BlockStatement" && n.body.body.some((s) => s.directive === "use strict");
    gives = n.generator || n.async ? null : special;
    special = null;
    const mine = gives, own5 = strict ? STRICT : MARK;
    gives = null;
    const params = n.params.map((p) => rep(p, pattern(p)));
    temps = [];
    gives = mine;
    let text;
    if (n.body.type === "BlockStatement") {
      const dirs2 = n.body.body.filter((s) => s.directive);
      const cut2 = dirs2.length ? dirs2[dirs2.length - 1].end : n.body.start + 1;
      const stmts = n.body.body.filter((s) => !s.directive).map((s) => rep(s, gen(s)));
      const head = [cut2, cut2, (dirs2.length ? ";" : own5) + (gives && gives !== "plain" ? `const ${T}g=${T}.asked();` : "") + decl(temps)];
      const first = dirs2.length ? [[n.body.start + 1, n.body.start + 1, own5]] : [];
      text = splice2(n, [...params, ...first, head, ...stmts, [n.body.end - 1, n.body.end - 1, note2(n)]]);
    } else {
      const from2 = n.params.length ? n.params[n.params.length - 1].end : n.start;
      const arrow = src.slice(from2, n.body.start).lastIndexOf("=>") + from2 + 2;
      const body2 = gen(n.body);
      const inner2 = (gives ? `${T}.give(${gives === "plain" ? 0 : T + ".asked()"},` : "") + splice2(n, [rep(n.body, body2)], arrow, n.end) + (gives ? ")" : "");
      text = splice2(n, [...params, [arrow, n.end, `{${own5}${decl(temps)}return (${inner2});${note2(n)}}`]]);
    }
    temps = outer;
    [strict, gives, valued] = was;
    return text;
  }
  const key = (m) => m.computed ? gen(m.property) : JSON.stringify(m.property.name);
  const native3 = (m) => m.object.type === "Super" || m.property.type === "PrivateIdentifier";
  const args = (list2) => "[" + list2.map(gen).join(",") + "]";
  const test = (n) => explain ? `${T}.t(${gen(n)}${checks(n) ? "" : mark2(n)})` : sure(n);
  const SUM2 = /^(\*\*|[-+*/%&|^]|<<|>>>?)$/, RANK = /^([!=]==?|[<>]=?)$/;
  const bare2 = (n) => {
    if (n.type === "Literal" && (typeof n.value === "number" || typeof n.value === "string")) return ` ${src.slice(n.start, n.end)}`;
    if (n.type === "BinaryExpression" && (SUM2.test(n.operator) || RANK.test(n.operator))) return `(${bare2(n.left)}${n.operator} ${bare2(n.right)})`;
    if (n.type === "UnaryExpression" && /^[-+~]$/.test(n.operator)) return `(${n.operator} ${bare2(n.argument)})`;
    if (n.type === "UnaryExpression" && /^(typeof|!)$/.test(n.operator)) return gen(n);
    return `${T}.u(${gen(n)})`;
  };
  const known3 = (n) => n.type === "Literal" && (typeof n.value === "boolean" || n.raw === "null");
  const sure = (n) => n.type === "LogicalExpression" && n.operator !== "??" ? `(${sure(n.left)}${n.operator}${sure(n.right)})` : n.type === "UnaryExpression" && n.operator === "!" ? `(!${sure(n.argument)})` : n.type === "BinaryExpression" && (SUM2.test(n.operator) || RANK.test(n.operator)) ? bare2(n) : `${T}.t(${gen(n)})`;
  let twice = false;
  const within5 = (n, re) => re.test(n.type) || children(n).some((c) => within5(c, re));
  function spot3(m) {
    const p = m.property, o = gen(m.object);
    if (explain || twice || !m.computed || p.type !== "BinaryExpression" || !SUM2.test(p.operator) || p.end - p.start > 60 || within5(p, /^(Call|New|TaggedTemplate|Class|Function|ArrowFunction)Expression$/)) return [o, key(m)];
    twice = true;
    try {
      const t = temp();
      return [`(${t}=${o})`, `(${T}.list(${t})?${bare2(p)}:${gen(p)})`];
    } finally {
      twice = false;
    }
  }
  const direct = (n) => n.callee.type === "Identifier" && n.callee.name === "eval" && !n.optional;
  function evaluate(n) {
    const a = args(n.arguments), s = site2(n);
    Object.assign(sites[s], { parent, spread: n.arguments.length === 1 && n.arguments[0].type === "SpreadElement" });
    return `(${T}.ask(eval,${a},${s})?${T}.did(${T}.now(),eval(${T}.code())):${T}.other())`;
  }
  function chain(n) {
    const conds = [];
    const guard = (text, ref2) => {
      const t = temp();
      conds.push([t, text, ref2]);
      return t;
    };
    const walk3 = (n2) => {
      if (n2.type === "MemberExpression") {
        let o = walk3(n2.object);
        if (n2.optional) o = guard(o);
        if (n2.property.type === "PrivateIdentifier") return `${o}.#${n2.property.name}`;
        return `${T}.get(${o},${key(n2)}${member6(n2)})`;
      }
      if (n2.type === "CallExpression") {
        const c = n2.callee;
        if (direct(n2)) return evaluate(n2);
        if (c.type === "MemberExpression" && !native3(c)) {
          let o = walk3(c.object);
          if (c.optional) o = guard(o);
          if (n2.optional) {
            const r = guard(`${T}.ref(${o},${key(c)})`, true);
            return `${T}.callref(${r},${args(n2.arguments)},${site2(n2)})`;
          }
          return `${T}.callm(${o},${key(c)},${args(n2.arguments)},${site2(n2)})`;
        }
        let f = walk3(c);
        if (n2.optional) f = guard(f);
        return `${T}.call(${f},${args(n2.arguments)},${site2(n2)})`;
      }
      return gen(n2);
    };
    const body2 = walk3(n);
    return conds.reduceRight((acc, [t, text, ref2]) => `((${t}=${text})${ref2 ? ".v" : ""}==null?undefined:${acc})`, body2);
  }
  const tick = () => valued ? `const ${T}z=${T}.tick();` : `${T}.tick();`;
  function loop(n, reps) {
    reps.push(rep(n.body, `{${tick()}${gen(n.body)}}`));
    return splice2(n, reps);
  }
  const semi = (text) => /;\s*$/.test(text) ? text : text + ";";
  const branch = /* @__PURE__ */ new Map();
  if (explain) (function walk3(n, b) {
    if (n.type === "Literal" && typeof n.value === "boolean" && b) branch.set(n, b);
    for (const c of children(n)) walk3(c, FN7.has(c.type) ? null : (n.type === "IfStatement" || n.type === "ConditionalExpression") && c !== n.test ? { test: n.test, was: c === n.consequent } : b);
  })(ast, null);
  function gen(n) {
    const lit = byNode.get(n);
    if (lit) return `${T}.L(${lit.id})`;
    if (inner?.tells && n.type === "Literal" && /^(number|bigint|string|boolean)$/.test(typeof n.value)) return `${T}.lost(${src.slice(n.start, n.end)},${inner.at})`;
    if (explain && n.type === "Literal" && typeof n.value === "boolean") {
      const b = branch.get(n);
      return `${T}.fixed(${n.value}${mark2(n)}${b ? `${mark2(b.test)},${b.was}` : ""})`;
    }
    switch (n.type) {
      case "ExpressionStatement":
        if (n.directive) return src.slice(n.start, n.end);
        if (!valued && n.expression.type === "UpdateExpression" && n.expression.argument.type === "Identifier") return update(n.expression, true) + ";";
        return semi(splice2(n, [rep(n.expression, gen(n.expression))]));
      case "VariableDeclaration":
        return semi(splice2(n, n.declarations.map((d) => rep(d, gen(d)))));
      case "VariableDeclarator":
        return splice2(n, [rep(n.id, pattern(n.id)), ...n.init ? [rep(n.init, gen(n.init))] : []]);
      case "ReturnStatement":
        if (gives && n.argument) return semi(splice2(n, [rep(n.argument, `${T}.give(${gives === "plain" ? 0 : T + "g"},${gen(n.argument)})`)]));
      // falls through
      case "ThrowStatement":
        return semi(generic(n));
      case "PropertyDefinition":
        return semi(splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], ...n.value ? [rep(n.value, owned(n))] : []]));
      case "MethodDefinition":
        return splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], rep(n.value, owned(n))]);
      case "ClassDeclaration":
      case "ClassExpression": {
        const was = [strict, parent];
        strict = true;
        try {
          const up = n.superClass && gen(n.superClass);
          parent = n.superClass ? temp() : null;
          return splice2(n, [...up ? [rep(n.superClass, `(${parent}=${up})`)] : [], rep(n.body, gen(n.body))]);
        } finally {
          [strict, parent] = was;
        }
      }
      case "ClassBody":
        return splice2(n, [[n.start + 1, n.start + 1, MARK + (parent && !n.body.some((b) => b.kind === "constructor") ? `constructor(...a){${MARK}${T}.built(super(...(a=${T}.base(${parent},a))),a)}` : "")], ...n.body.map((b) => rep(b, gen(b))), [n.end - 1, n.end - 1, note2(n)]]);
      case "FunctionDeclaration":
      case "FunctionExpression":
      case "ArrowFunctionExpression":
        return fn(n);
      case "Property": {
        if (n.shorthand) return src.slice(n.start, n.end);
        return splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], rep(n.value, !n.computed && !n.method && (n.key.name ?? n.key.value) === "__proto__" ? `${T}.u(${gen(n.value)})` : owned(n))]);
      }
      case "ObjectExpression": {
        const ids = [], more = [], from2 = (text2) => {
          if (!named) return text2;
          const t = temp();
          more.push(t);
          return `${t}=${text2}`;
        };
        const text = splice2(n, n.properties.map((p) => {
          if (p.type === "SpreadElement") return rep(p, `...${T}.u(${from2(gen(p.argument))})`);
          if (nameIds.has(p.key)) ids.push(nameIds.get(p.key));
          return rep(p, p.computed ? splice2(p, [rep(p.key, `${T}.u(${from2(gen(p.key))})`), rep(p.value, gen(p.value))]) : gen(p));
        }));
        return named && (ids.length || more.length) ? `${T}.O(${text},[${ids}],[${more}])` : text;
      }
      case "SequenceExpression":
        return `(${generic(n)})`;
      case "TemplateLiteral":
        if (inner) return `${T}.X(${T}.tmpl${splice2(n, n.expressions.map((e) => rep(e, "0")))},[${n.expressions.map(gen).join(",")}])`;
        return `${T}.T([${n.quasis.map((q) => byNode.get(q).id)}],[${n.expressions.map(gen).join(",")}])`;
      case "TaggedTemplateExpression":
        if (n.tag.type !== "MemberExpression" || !native3(n.tag)) {
          const q = n.quasi, m = n.tag.type === "MemberExpression";
          if (inner) return `${T}.call${m ? "m" : ""}(${m ? gen(n.tag.object) + "," + key(n.tag) : gen(n.tag)},[${T}.tmpl${splice2(q, q.expressions.map((e) => rep(e, "0")))}${q.expressions.map((e) => "," + gen(e)).join("")}],${site2(n)})`;
          return `${T}.tag${m ? "m" : ""}(${m ? gen(n.tag.object) + "," + key(n.tag) : gen(n.tag)},[${q.quasis.map((e) => byNode.get(e).id)}],${JSON.stringify(q.quasis.map((e) => e.value.raw))},${args(q.expressions)},${site2(n)})`;
        }
        return splice2(n, [rep(n.tag, gen(n.tag)), ...n.quasi.expressions.map((e) => rep(e, `${T}.u(${gen(e)})`))]);
      case "BinaryExpression":
        if (n.left.type === "PrivateIdentifier") return splice2(n, [rep(n.right, gen(n.right))]);
        if (!explain && RANK.test(n.operator)) return bare2(n);
        if (!explain && SUM2.test(n.operator) && (known3(n.left) || known3(n.right))) return `${T}.sure(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)})`;
        return `${T}.B(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)}${COMPARES.test(n.operator) ? mark2(n) : ""})`;
      case "LogicalExpression": {
        const t = temp(), l = `${t}=${gen(n.left)}`, m = n.operator === "??" || checks(n.left) ? "" : mark2(n.left);
        if (n.operator === "&&") return `(${T}.t(${l}${m})?${gen(n.right)}:${t})`;
        if (n.operator === "||") return `(${T}.t(${l}${m})?${t}:${isNum(n.right) && Object.is(n.right.value, 0) ? `${T}.zero(${t},${gen(n.right)})` : gen(n.right)})`;
        return `((${l})!=null?${t}:${gen(n.right)})`;
      }
      case "ConditionalExpression":
        return `(${test(n.test)}?${gen(n.consequent)}:${gen(n.alternate)})`;
      case "UnaryExpression":
        if (n.operator === "typeof") return n.argument.type === "Identifier" ? `(typeof ${n.argument.name}==="undefined"?"undefined":${T}.type(${n.argument.name}${mark2(n)}))` : `${T}.type(${gen(n.argument)}${mark2(n)})`;
        if (n.operator === "!" && explain) return `${T}.not(${test(n.argument)}${mark2(n)})`;
        if (n.operator === "!") return `(!${test(n.argument)})`;
        if (n.operator === "delete") {
          const a = n.argument;
          if (named && a.type === "MemberExpression" && !native3(a)) {
            const t = temp();
            return `delete (${t}=${gen(a.object)})[${T}.gone(${t},${key(a)})]`;
          }
          return a.type === "MemberExpression" ? splice2(n, [rep(a, pattern(a))]) : src.slice(n.start, n.end);
        }
        if (n.operator === "void") return `(void ${gen(n.argument)})`;
        return `${T}.U(${JSON.stringify(n.operator)},${gen(n.argument)})`;
      case "UpdateExpression":
        return update(n, false);
      case "AssignmentExpression":
        return assign(n);
      case "MemberExpression":
        if (native3(n)) return splice2(n, [...n.object.type === "Super" ? [] : [rep(n.object, gen(n.object))], ...n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : []]);
        {
          const [o, k] = spot3(n);
          return `${T}.get(${o},${k}${member6(n)})`;
        }
      case "ChainExpression":
        return chain(n.expression);
      case "CallExpression": {
        const c = n.callee;
        if (direct(n)) return evaluate(n);
        if (c.type === "MemberExpression" && c.object.type === "Super") return `${T}.sup(${gen(c)},this,${args(n.arguments)},${site2(n)})`;
        if (c.type === "Super" && n.arguments.length) {
          const t = temp();
          return `${T}.built(super(...(${t}=${T}.base(${parent},${args(n.arguments)}))),${t})`;
        }
        if (c.type === "Super" || c.type === "MemberExpression" && native3(c))
          return splice2(n, [...c.type === "Super" ? [] : [rep(c, gen(c))], ...c.type === "Super" && n.arguments.length ? [[n.arguments[0].start, n.arguments[n.arguments.length - 1].end, `...${T}.sa(${args(n.arguments)})`]] : n.arguments.map((a) => rep(a, gen(a)))]);
        if (c.type === "MemberExpression") return `${T}.callm(${gen(c.object)},${key(c)},${args(n.arguments)},${site2(n)})`;
        return `${T}.call(${gen(c)},${args(n.arguments)},${site2(n)})`;
      }
      case "NewExpression":
        return `${T}.new(${gen(n.callee)},${args(n.arguments)},${site2(n.callee)}${mark2(n)})`;
      case "YieldExpression":
        return n.delegate ? splice2(n, [rep(n.argument, `${T}.it(${gen(n.argument)}${mark2(n.argument)})`)]) : generic(n);
      case "SpreadElement":
        return `...${T}.it(${gen(n.argument)}${mark2(n.argument)})`;
      case "IfStatement":
        return splice2(n, [rep(n.test, test(n.test)), rep(n.consequent, gen(n.consequent)), ...n.alternate ? [rep(n.alternate, gen(n.alternate))] : []]);
      case "WhileStatement":
      case "DoWhileStatement":
        return loop(n, [rep(n.test, test(n.test))]);
      case "ForStatement": {
        const r = [];
        if (n.init) r.push(rep(n.init, n.init.type === "VariableDeclaration" ? gen(n.init).replace(/;$/, "") : gen(n.init)));
        if (n.test) r.push(rep(n.test, test(n.test)));
        if (n.update) r.push(rep(n.update, n.update.type === "UpdateExpression" && n.update.argument.type === "Identifier" ? update(n.update, true) : gen(n.update)));
        return loop(n, r);
      }
      case "ForOfStatement":
      case "ForInStatement": {
        const v = n.left.type === "VariableDeclaration" ? n.left.declarations[0] : null, id2 = v ? v.id : n.left;
        if (n.type === "ForInStatement" && id2.type === "Identifier" && !v?.init) {
          const k = T + "k" + ++tempN, o = temp(), name = `${T}.nm(${o},${k})`;
          return splice2(n, [rep(n.left, `const ${k}`), rep(n.right, `${o}=${T}.u(${gen(n.right)})`), rep(n.body, `{${tick()}${v ? n.left.kind + " " : valued ? `const ${T}y=` : ""}${id2.name}=${explain ? `${T}.name(${name}${mark2(n.right)})` : name};${gen(n.body)}}`)]);
        }
        const left2 = n.left.type === "VariableDeclaration" ? splice2(n.left, n.left.declarations.map((d) => rep(d.id, pattern(d.id)))) : pattern(n.left);
        return loop(n, [rep(n.left, left2), rep(n.right, `${T}.${n.type === "ForOfStatement" ? "it" : "u"}(${gen(n.right)}${n.type === "ForOfStatement" ? mark2(n.right) : ""})`)]);
      }
      case "SwitchStatement":
        return splice2(n, [rep(n.discriminant, `${T}.u(${gen(n.discriminant)})`), ...n.cases.map((c) => rep(c, gen(c)))]);
      case "SwitchCase":
        return splice2(n, [...n.test ? [rep(n.test, `${T}.u(${gen(n.test)})`)] : [], ...n.consequent.map((c) => rep(c, gen(c)))]);
      case "CatchClause":
        return splice2(n, [...n.param ? [rep(n.param, pattern(n.param))] : [], rep(n.body, gen(n.body))]);
      case "LabeledStatement":
        return splice2(n, [rep(n.body, gen(n.body))]);
      case "ImportExpression":
      case "MetaProperty":
      case "Identifier":
      case "Literal":
      case "Super":
      case "ThisExpression":
      case "BreakStatement":
      case "ContinueStatement":
      case "DebuggerStatement":
      case "EmptyStatement":
        return src.slice(n.start, n.end);
      default:
        return generic(n);
    }
  }
  const PRIMS = /^(toString|valueOf|Symbol\.toPrimitive)$/;
  function owned(n) {
    const k = n.computed ? src.slice(n.key.start, n.key.end) : n.key.name ?? n.key.value, f = FN7.has(n.value.type);
    if (k === "Symbol.toStringTag" && n.computed) {
      if (!f) return `${T}.u(${gen(n.value)})`;
      if (n.kind === "get") special = "plain";
    } else if (f && PRIMS.test(k) && n.kind !== "get" && n.kind !== "set") special = "asked";
    return gen(n.value);
  }
  function update(n, discard) {
    const d = n.operator === "++" ? 1 : -1, a = n.argument, inc = once2.has(n) ? "once" : "inc";
    if (a.type === "Identifier") {
      if (n.prefix || discard) return `(${a.name}=${T}.${inc}(${a.name},${d}${mark2(n)}))`;
      const t = temp();
      return `(${t}=${T}.num(${a.name}),${a.name}=${T}.${inc}(${t},${d}${mark2(n)}),${t})`;
    }
    if (native3(a)) return splice2(n, [rep(a, gen(a))]);
    return `${T}.upd(${gen(a.object)},${key(a)},${d},${n.prefix},${site2(n)}${mark2(n)})`;
  }
  function assign(n) {
    const { left: left2, right, operator: op2 } = n;
    const member7 = left2.type === "MemberExpression";
    if (op2 === "=") {
      if (member7 && !native3(left2)) {
        const [o, k] = spot3(left2);
        return `${T}.set(${o},${k},${member7 && FN7.has(right.type) && PRIMS.test(src.slice(left2.property.start, left2.property.end)) ? (special = "asked", gen(right)) : gen(right)},${site2(n)})`;
      }
      return `(${splice2(n, [rep(left2, member7 ? gen(left2) : pattern(left2)), rep(right, gen(right))])})`;
    }
    const bin = op2.slice(0, -1), logical = bin === "&&" || bin === "||" || bin === "??";
    if (!member7 || native3(left2)) {
      const L = member7 ? gen(left2) : left2.name;
      if (!logical) return `(${L}=${T}.B(${JSON.stringify(bin)},${L},${gen(right)}))`;
      const set2 = `(${L}=${gen(right)})`;
      return bin === "&&" ? `(${T}.t(${L})?${set2}:${L})` : bin === "||" ? `(${T}.t(${L})?${L}:${set2})` : `(${L}!=null?${L}:${set2})`;
    }
    const ref2 = `${T}.ref(${gen(left2.object)},${key(left2)})`;
    if (!logical) return `${T}.opset(${ref2},${JSON.stringify(bin)},${gen(right)},${site2(n)})`;
    const t = temp(), set = `${T}.set(${t}.o,${t}.k,${gen(right)},${site2(n)})`;
    return bin === "&&" ? `(${T}.t((${t}=${ref2}).v)?${set}:${t}.v)` : bin === "||" ? `(${T}.t((${t}=${ref2}).v)?${t}.v:${set})` : `((${t}=${ref2}).v!=null?${t}.v:${set})`;
  }
  const dirs = ast.body.filter((s) => s.directive);
  const body = splice2(ast, ast.body.map((s) => rep(s, gen(s))), 0, src.length);
  const names4 = page === null ? "" : lend(ast, [page, ...lits.filter((l) => typeof l.value === "string").map((l) => l.value)], T + ".lend");
  return { name: T, temps: tempN, code: (own4 ? '"use strict";' : "") + decl(temps) + names4 + body.replace(/^#!/, "//"), lits, sites, marks, ast, home: here };
}

// src/together.js
var STEPS = 3e3;
var WAYS2 = 8;
var WORK = 2e6;
function pieces(root3) {
  const out = [], stack = [root3];
  while (stack.length) {
    const x = stack.pop();
    if (x.t === "cat") for (let i2 = x.parts.length - 1; i2 >= 0; i2--) stack.push(x.parts[i2]);
    else out.push(x);
  }
  return out;
}
function literals(roots) {
  const seen = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map(), stack = [...roots];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.t === "lit") out.set(n.id, n);
    stack.push(...kids(n));
  }
  return { out, size: seen.size };
}
function cuts(gaps, fixed2, text) {
  const n = gaps.length, head = fixed2[0], tail = fixed2[n], stop = text.length - tail.length, ways = [];
  if (!text.startsWith(head) || !text.endsWith(tail) || stop < head.length) return ways;
  let at2 = head.length;
  for (let i2 = 1; i2 < n; i2++) {
    at2 = text.indexOf(fixed2[i2], at2);
    if (at2 < 0) return ways;
    at2 += fixed2[i2].length;
  }
  if (at2 > stop) return ways;
  let steps = 0;
  const got = new Array(n), said = /* @__PURE__ */ new Map(), stack = [], ends = (i2, from2) => {
    if (i2 === n - 1) return [stop];
    const old = gaps[i2].v.length, was = said.get(gaps[i2].key), list2 = [];
    if (was !== void 0) return text.startsWith(fixed2[i2 + 1], from2 + was.length) ? [from2 + was.length] : [];
    for (let e = text.indexOf(fixed2[i2 + 1], from2); e >= 0 && e <= stop && list2.length < 12; e = text.indexOf(fixed2[i2 + 1], e + 1)) {
      list2.push(e);
      if (++steps > STEPS) break;
    }
    return list2.sort((a, b) => Math.abs(a - from2 - old) - Math.abs(b - from2 - old));
  };
  stack.push({ from: head.length, list: ends(0, head.length), k: 0, own: false });
  while (stack.length && ways.length < WAYS2 && ++steps < STEPS) {
    const i2 = stack.length - 1, top = stack[i2], gap = gaps[i2];
    if (top.own) {
      said.delete(gap.key);
      top.own = false;
    }
    if (top.k === top.list.length) {
      stack.pop();
      continue;
    }
    const e = top.list[top.k++], want = text.slice(top.from, e);
    if (e < top.from || said.has(gap.key) && said.get(gap.key) !== want || !gap.fits(want)) continue;
    if (!said.has(gap.key)) {
      said.set(gap.key, want);
      top.own = true;
    }
    got[i2] = want;
    if (i2 === n - 1) {
      ways.push(got.slice());
      continue;
    }
    const from2 = e + fixed2[i2 + 1].length;
    stack.push({ from: from2, list: ends(i2 + 1, from2), k: 0, own: false });
  }
  return ways;
}
function together2(root3, text) {
  const parts = pieces(root3), d = diff(root3.v, text), front = [], back = [];
  let at2 = 0;
  for (const p of parts) {
    const a = at2, b = at2 += p.v.length;
    if (a <= d.s && b >= d.s) front.push(p);
    if (a <= d.e && b >= d.e) back.push(p);
  }
  const one = literals(front), two2 = literals(back).out, both2 = [...one.out.values()].filter((l) => two2.has(l.id));
  if (!both2.length) return [];
  const most2 = Math.max(4, Math.min(200, WORK / literals([root3]).size | 0)), exact = [], maybe = [];
  for (const lit of both2.slice(0, most2)) {
    const word = typeof lit.v === "string", p = plan(root3, lit), gaps = [], fixed2 = [""];
    let moving = 0;
    for (const x of parts) {
      if (!p.isDep(x)) {
        fixed2[fixed2.length - 1] += x.v;
        continue;
      }
      moving++;
      if (word && gaps.length && !fixed2[fixed2.length - 1]) {
        gaps[gaps.length - 1].of.push(x);
        continue;
      }
      gaps.push({ of: [x] });
      fixed2.push("");
    }
    if (moving < 2) continue;
    for (const g of gaps) {
      const x = g.node = g.of.length > 1 ? cat(g.of) : g.of[0];
      g.v = x.v;
      g.key = x.t === "lit" ? x.id : g.of.length > 1 ? g : x.t === "fmt" && x.plain ? x.num : x;
      g.fits = x.t !== "fmt" ? () => true : x.plain ? (w) => w !== "" && String(typeof x.num.v === "bigint" ? typedBig(w) : human(w)) === w : /* @__PURE__ */ ((seen2) => (w) => {
        if (!seen2.has(w)) seen2.set(w, readBack(x.f, w) !== null);
        return seen2.get(w);
      })(/* @__PURE__ */ new Map());
    }
    const works2 = (x) => p.run(x) === text, seen = /* @__PURE__ */ new Set();
    const add = (x, more, far) => {
      if (x === null || x === void 0 || x === lit.v || seen.has(x)) return;
      seen.add(x);
      const goal = word ? { lit, text: x } : { leaf: lit, to: x, ...more };
      if (works2(x)) exact.push(goal);
      else maybe.push({ goal: { ...goal, guess: true }, far });
    };
    const only = parts.filter((x) => p.isDep(x));
    if (word && only.every((x) => x === only[0] || x.t === "lit")) {
      const size2 = lit.v.length + (text.length - root3.v.length) / only.length;
      if (Number.isInteger(size2) && size2 >= 0 && text.startsWith(fixed2[0])) {
        const x = text.slice(fixed2[0].length, fixed2[0].length + size2);
        if (works2(x)) {
          add(x);
          continue;
        }
      }
    }
    for (const way of cuts(gaps, fixed2, text)) {
      const ends = [...new Map(gaps.map((g, i2) => [g.key, { x: g.node, want: way[i2] }])).values()].filter((e) => e.want !== e.x.v);
      const tries = [.../* @__PURE__ */ new Set([ends[0], ends[ends.length - 1], ends.reduce((a, b) => b && (!a || b.want.length > a.want.length) ? b : a, null)])].filter(Boolean);
      for (const { x, want } of tries) for (const g of textGoals(x, want)) {
        if (g.lit) {
          if (word && g.lit.id === lit.id) add(g.text, null, depth(x, lit));
          continue;
        }
        for (const leaf of word ? leaves(g.num).filter((l) => l.t === "parse" && textSource(l.str)?.id === lit.id) : [lit]) {
          const change2 = (y2) => leaf === lit ? y2 : inside3(leaf, y2);
          let y = solveLeaf(g.num, leaf, g.target, g.accept, (y2) => works2(change2(y2)));
          if (y === null) y = solveLeaf(g.num, leaf, g.target, g.accept);
          if (y !== null && y !== leaf.v) add(change2(y), { num: ends.map((e) => e.x.num).find((q) => q && unwritten(q)) || g.num, target: g.target, accept: () => false }, depth(x, lit));
        }
      }
    }
  }
  return exact.length ? exact : maybe.sort((a, b) => a.far - b.far).slice(0, 4).map((m) => m.goal);
}
function inside3(leaf, y) {
  const s = respell2(leaf.str.v, y, leaf.f);
  return s === null ? void 0 : textGoals(leaf.str, s)[0]?.text;
}

// src/caption.js
var member5 = (n) => n.type === "MemberExpression";
var TEXT = /^(textContent|innerText|innerHTML)$/;
var LAYOUT = /^(pad(Start|End)|repeat|to(Fixed|Precision|String))$/;
var printing = (n) => n.type === "CallExpression" && member5(n.callee) && (n.callee.object.name === "console" || n.callee.object.name === "document" && /^write/.test(n.callee.property.name));
var words = (s) => /\p{L}{2}/u.test(s);
var inside4 = (a, b) => a.start >= b.start && a.end <= b.end;
var children2 = (n) => Object.values(n).flatMap((v) => Array.isArray(v) ? v : [v]).filter((c) => c && typeof c.type === "string");
var all = (n, f, out = []) => {
  if (f(n)) out.push(n);
  for (const c of children2(n)) all(c, f, out);
  return out;
};
var spoken = (n) => all(n, (x) => x.type === "Literal" && typeof x.value === "string" && words(x.value) || x.type === "TemplateElement" && words(x.value.cooked ?? "")).length > 0;
function beside(ast, lit) {
  const path = [];
  for (let n = ast; n; ) {
    path.push(n);
    n = children2(n).find((c) => inside4(lit, c));
  }
  let i2 = path.length - 1, passed = false, at2 = null;
  if (path[i2].type !== "Literal" && path[i2].type !== "TemplateElement") return null;
  for (let child = path[i2--]; i2 >= 0 && !at2; child = path[i2--]) {
    const p = path[i2];
    if (printing(p)) at2 = p;
    else if (p.type === "AssignmentExpression") {
      if (p.right !== child || !member5(p.left) || !TEXT.test(p.left.property.name)) return null;
      at2 = p;
    } else if (p.type === "CallExpression") {
      if (p.callee !== child) passed = true;
    } else if (!/^(BinaryExpression|ConditionalExpression|LogicalExpression|TemplateLiteral|ArrayExpression|MemberExpression)$/.test(p.type)) return null;
  }
  if (!at2 || passed && !/[:\uff1a]\s*$/.test(lit.value)) return null;
  const k = path.findIndex((n) => n.type === "ExpressionStatement" && n.expression === at2), body = k > 0 && path[k - 1].body;
  const next2 = [];
  if (Array.isArray(body)) for (const s of body.slice(body.indexOf(path[k]) + 1, body.indexOf(path[k]) + 4)) {
    if (s.type === "ExpressionStatement" && printing(s.expression) && spoken(s)) break;
    next2.push(s);
  }
  const home2 = path.slice(0, i2 + 1).findLast((n) => /Function(Declaration|Expression)$/.test(n.type)) || ast;
  return { at: at2, next: next2, home: home2 };
}
function numbers(from2, to) {
  if (from2.replace(/\d+/g, "#") !== to.replace(/\d+/g, "#")) return null;
  const now2 = [...to.matchAll(/\d+/g)];
  return [...from2.matchAll(/\d+/g)].map((m, i2) => ({ s: m.index, was: m[0], now: now2[i2][0], at: now2[i2].index })).filter((m) => m.was !== m.now);
}
var around2 = (text, s) => {
  let e = s;
  while (s > 0 && /[\p{L}\p{N}_$.-]/u.test(text[s - 1]) && !/\.\.$|--$/.test(text.slice(0, s))) s--;
  while (e < text.length && /[\p{L}\p{N}_$.-]/u.test(text[e]) && !/^(\.\.|--)/.test(text.slice(e))) e++;
  return text.slice(s, e).replace(/^[-.]+|[-.]+$/g, "");
};
function caption(ast, lits, c, root3, locked) {
  const { lit, from: from2, to } = c;
  if (c.kind !== "text" || c.more?.length || !/^(str|tpl)$/.test(lit.kind) || typeof from2 !== "string" || !words(from2) || !root3 || !flat(root3).some((p) => p.t === "lit" && p.id === lit.id)) return null;
  const changed = numbers(from2, to), place3 = changed?.length && beside(ast, lit);
  if (!place3) return null;
  const { at: at2, next: next2, home: home2 } = place3, near2 = [at2, ...next2], names4 = new Set(all(at2, (n) => n.type === "Identifier").map((n) => n.name));
  const made2 = all(ast, (n) => n.type === "VariableDeclarator" && n.id.type === "Identifier" && names4.has(n.id.name) && !!n.init && !/^(Array|Object)Expression$/.test(n.init.type)).map((n) => n.init);
  const layout = new Set(near2.concat(made2).flatMap((r) => all(r, (n) => n.type === "CallExpression" && member5(n.callee) && LAYOUT.test(n.callee.property.name))).flatMap((n) => n.arguments.map((a) => a.start)));
  const written5 = (n, where) => lits.find((l) => l !== lit && l.kind === "num" && Number(l.value) === n && !l.works && !layout.has(l.start) && !locked(l) && where.some((r) => inside4(l, r)));
  const upTo = (n, where) => where.flatMap((r) => all(r, (x) => x.type === "BinaryExpression" && x.right.type === "Literal" && (x.operator === "<=" && x.right.value === n - 1 || x.operator === "<" && x.right.value === n + 1)))[0];
  for (const { s, was, now: now2, at: t } of changed) {
    const word = around2(from2, s), then = around2(to, t);
    if (/^[\p{L}_$][\p{L}_$]+\d/u.test(word)) {
      const find2 = (w, where) => where.flatMap((r) => all(r, (n2) => n2.type === "Identifier" && n2.name.includes(w)))[0], n = find2(word, near2);
      if (n) {
        if (!find2(then, near2)) return n;
        continue;
      }
      const own4 = (w) => all(home2, (n2) => (n2.type === "Identifier" ? n2.name : n2.type === "Literal" ? n2.value : null) === w)[0], m = own4(word), l = m && lits.find((l2) => l2.kind === "str" && l2.start === m.start);
      if (m && !(l && locked(l)) && !own4(then)) return m;
    } else if (/^\d+([-/.:]\d+){2,}$/.test(word)) {
      const find2 = (w) => lits.find((l2) => l2 !== lit && l2.kind === "str" && l2.value === w && !locked(l2) && near2.some((r) => inside4(l2, r))), l = find2(word);
      if (l && !find2(then)) return l;
    } else {
      const n = Number(word.match(/^\d+(\.\d+)?/)?.[0]), m = Number(then.match(/^\d+(\.\d+)?/)?.[0]);
      if (!/^\d/.test(word) || Number.isNaN(n)) continue;
      const before2 = from2.slice(0, s), after = from2.slice(s + was.length);
      const bound = /[<>=\u2264\u2265]\s*$/.test(before2) || /^\s*(\.\.+|[-\u2013\u2014]|to\b)\s*\d/.test(after) || /\d\s*(\.\.+|[-\u2013\u2014]|to)\s*$/.test(before2);
      if (n < 10 && !bound && (n < 3 || !/^\s+\p{L}{2}/u.test(after))) continue;
      const where = n < 3 ? [at2] : n < 10 ? near2 : [...near2, ...made2], l = written5(n, where), last2 = !l && n >= 10 && upTo(n, near2);
      if (l && !written5(m, where)) return l;
      if (last2 && !written5(m, where) && !upTo(m, near2)) return last2;
      const other = Number(after.match(/^\s*(?:\.\.+|[-\u2013\u2014]|to\b)\s*(\d+)/)?.[1]), end = other >= 10 && changed.length === 1 && written5(other, near2);
      if (end) return end;
    }
  }
  return null;
}

// src/choose.js
var ROLE = { data: 0, setting: 0.35, named: 0.8, arg: 0.8, formula: 3.6, seed: 6 };
var digits2 = (x) => String(Math.abs(x)).replace(/e.*/, "").replace(".", "").replace(/^0+|0+$/g, "").length;
var spread = (c) => 0.4 * Math.log2(Math.max(c.reach, 1));
var rough = (c) => Math.abs(c.from) < 10 ? 0 : (Number.isInteger(c.from) && !Number.isInteger(c.to) ? 1.5 : 0) + 0.3 * Math.min(Math.max(digits2(c.to) - Math.max(digits2(c.from), 2), 0), 5);
var light = (x) => typeof x === "bigint" ? Math.max(-1e300, Math.min(1e300, Number(x))) : x;
function score(c) {
  if (c.date) return c.cost + (ROLE[c.role] ?? 1) + spread(c) + 0.35 * Math.log2(1 + (c.depth || 0));
  if (c.kind === "text") return 0;
  const { role } = c, from2 = light(c.from), to = light(c.to);
  let s = ROLE[role] ?? 1;
  if (Number.isInteger(from2) && !Number.isInteger(to)) s += 1.5;
  s += 0.3 * Math.min(Math.max(digits2(to) - Math.max(digits2(from2), 2), 0), 5);
  s += spread(c);
  s += 0.35 * Math.log2(1 + (c.depth || 0));
  s += from2 === 0 ? role === "data" ? 0.5 : 3 : to === 0 || Math.sign(from2) !== Math.sign(to) ? 2 : Math.min(Math.abs(Math.log(to / from2)), 3);
  return s;
}
function rank(list2) {
  for (const c of list2) c.score = score(c);
  return list2.sort((a, b) => Math.abs(a.score - b.score) > 1e-9 ? a.score - b.score : Math.abs(light(b.from)) - Math.abs(light(a.from)) || a.start - b.start);
}

// src/later.js
var LIMITS2 = { steps: 600, look: 400, one: 3e3 };
var TIMERS = ["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame", "requestIdleCallback"];
var CLEAR = ["clearTimeout", "clearInterval", "clearImmediate", "cancelAnimationFrame", "cancelIdleCallback"];
var NAMES = [...TIMERS, ...CLEAR, "performance"];
var WAITS = /\b(async|await|Promise|then|queueMicrotask|fromAsync)\b/;
var WORD3 = new RegExp("^" + WAITS.source + "$");
function waits(source2, ast) {
  if (!WAITS.test(source2) || !ast || /\b(eval|Function)\b/.test(source2)) return WAITS.test(source2);
  const stack = [ast];
  while (stack.length) {
    const n = stack.pop();
    if (n.async || n.await || n.type === "AwaitExpression" || n.type === "Identifier" && WORD3.test(n.name) || n.type === "Literal" && WORD3.test(n.value) || n.type === "TemplateElement" && WORD3.test(n.value.cooked)) return true;
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") stack.push(c);
    }
  }
  return false;
}
var hop = () => new Promise((done) => {
  if (typeof setImmediate === "function") return setImmediate(done);
  const c = new MessageChannel();
  c.port1.onmessage = () => {
    c.port1.close();
    done();
  };
  c.port2.postMessage(0);
});
var Clock = class {
  #list = [];
  #n = 0;
  #t = 0;
  #depth = 0;
  #real = null;
  #ids = /* @__PURE__ */ new Map();
  constructor(G) {
    this.G = G;
    this.web = !!G.document;
    for (const k of TIMERS) if (G[k]) this[k] = (f, ...a) => this.#add(k, f, a);
    for (const k of CLEAR) if (G[k]) this[k] = (id2) => this.#clear(id2);
    const p = G.performance;
    if (p) this.performance = new Proxy(p, { get: (t, k) => k === "now" ? () => this.now() : typeof t[k] === "function" ? t[k].bind(t) : t[k] });
  }
  now() {
    return this.#t + (this.#real === null ? 0 : Date.now() - this.#real);
  }
  #add(kind, f, a) {
    if (typeof f !== "function") return this.G[kind](f, ...a);
    const timed = kind === "setTimeout" || kind === "setInterval", e = { id: ++this.#n, kind, f, args: timed ? a.slice(1) : kind === "setImmediate" ? a : [], depth: this.#depth + 1 };
    let ms = Math.trunc(Number(a[0])) || 0;
    if (ms > 2147483647) ms = 1;
    e.ms = !timed ? 0 : Math.max(ms, this.web ? e.depth > 5 ? 4 : kind === "setInterval" ? 1 : 0 : 1);
    this.#put(e);
    if (this.web || !timed && kind !== "setImmediate") return e.id;
    const h = { ref: () => h, unref: () => h, hasRef: () => true, refresh: () => {
      this.#drop(e);
      this.#put(e);
      return h;
    }, close: () => {
      this.#drop(e);
      return h;
    }, [Symbol.toPrimitive]: () => e.id };
    this.#ids.set(h, e.id);
    return h;
  }
  #put(e) {
    const t = this.now(), frame = 1e3 / 60;
    e.due = e.kind === "requestAnimationFrame" ? (Math.floor(t / frame + 1e-6) + 1) * frame : t + (e.kind === "requestIdleCallback" ? 1 : e.ms);
    e.turn = ++this.#n;
    this.#list.push(e);
    if (this.#real !== null) this.#start(e);
  }
  #drop(e) {
    const i2 = this.#list.indexOf(e);
    if (i2 >= 0) this.#list.splice(i2, 1);
    if (e.stop) {
      e.stop();
      e.stop = null;
    }
    e.gone = true;
  }
  #clear(id2) {
    id2 = this.#ids.get(id2) ?? Number(id2);
    const e = this.#list.find((x) => x.id === id2) || (this.#now?.id === id2 ? this.#now : null);
    if (e) this.#drop(e);
  }
  #now = null;
  #fire(e) {
    const i2 = this.#list.indexOf(e);
    if (i2 < 0) return;
    this.#list.splice(i2, 1);
    e.gone = false;
    this.#now = e;
    this.#depth = e.depth;
    const args = e.kind === "requestAnimationFrame" ? [this.now()] : e.kind === "requestIdleCallback" ? [{ didTimeout: false, timeRemaining: () => 50 }] : e.args;
    try {
      e.f.apply(this.web ? this.G : void 0, args);
    } finally {
      this.#now = null;
      if (e.kind === "setInterval" && !e.gone && !this.stopped) {
        e.depth++;
        this.#put(e);
      }
    }
  }
  get waiting() {
    return this.#list.length > 0;
  }
  /** Jump to the next timer and run it. */
  step() {
    let e = this.#list[0];
    for (const x of this.#list) if (x.due < e.due || x.due === e.due && x.turn < e.turn) e = x;
    this.#t = Math.max(this.#t, e.due);
    this.#fire(e);
  }
  #start(e) {
    const { G } = this;
    if (e.kind === "requestAnimationFrame") {
      const id2 = G.requestAnimationFrame(() => this.#fire(e));
      e.stop = () => G.cancelAnimationFrame(id2);
    } else {
      const id2 = G.setTimeout(() => this.#fire(e), Math.max(e.due - this.now(), 0));
      e.stop = () => G.clearTimeout(id2);
    }
  }
  /** The check is over: from here on, time is real. */
  release() {
    if (this.#real === null && !this.stopped) {
      this.#real = Date.now();
      for (const e of this.#list) this.#start(e);
    }
  }
  stop() {
    this.stopped = true;
    for (const e of [...this.#list]) this.#drop(e);
  }
};
var Halt = class extends Error {
  constructor(why2) {
    super(why2);
    this.why = why2;
  }
};
async function settle(clock, { steps, until: until2, strict, signal }) {
  const errors = [], { G } = clock, say = (e) => {
    errors.push(String(e?.message ?? e));
  };
  const node = !G.document && typeof process !== "undefined" && process.on ? process : null, heard = (e) => say(e.reason);
  if (node) node.on("unhandledRejection", say);
  else G.addEventListener?.("unhandledrejection", heard);
  let n = 0;
  try {
    for (; ; ) {
      await hop();
      if (signal?.stopped || clock.stopped) throw new Halt("stopped");
      if (!clock.waiting || n >= steps) break;
      if (Date.now() > until2) {
        if (strict) throw new Halt("slow");
        break;
      }
      n++;
      try {
        clock.step();
      } catch (e) {
        say(e);
      }
    }
    if (!node) await hop();
    if (signal?.stopped || clock.stopped) throw new Halt("stopped");
  } finally {
    if (node) node.off("unhandledRejection", say);
    else G.removeEventListener?.("unhandledrejection", heard);
  }
  return { errors, steps: n, quiet: !clock.waiting };
}
function ownTimers(source2, ast) {
  const made2 = /* @__PURE__ */ new Set(), at2 = [], names4 = (n) => {
    if (!n) return;
    if (n.type === "Identifier") made2.add(n.name);
    each(n, names4);
  };
  const each = (n, f) => {
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") f(c);
    }
  };
  (function walk3(n) {
    if (n.type === "VariableDeclarator") names4(n.id);
    if (/Function|^Class/.test(n.type)) {
      names4(n.id);
      n.params?.forEach(names4);
    }
    if (n.type === "CatchClause") names4(n.param);
    if (n.type === "MemberExpression" && !n.computed && n.object.type === "Identifier" && /^(window|self|globalThis)$/.test(n.object.name) && NAMES.includes(n.property.name)) at2.push(n);
    each(n, walk3);
  })(ast);
  let out = source2;
  for (const n of at2.sort((a, b) => b.start - a.start)) if (!made2.has(n.object.name) && !made2.has(n.property.name)) out = out.slice(0, n.start) + n.property.name + out.slice(n.end);
  return out;
}
var SAYS = {
  late: "This appears only after the first run, so it needs an edit that waits (editLater).",
  outside: "This appears only after waiting for something outside your code, so an edit to it cannot be checked.",
  used: "This appeared after something was done on the page, such as a click. An edit starts the program again from the beginning, where this is not shown yet, so it cannot be checked.",
  endless: "This program never stops, and this did not come up again in the part that was checked, so an edit to it cannot be checked.",
  moving: "This keeps changing on its own, so there is no settled value to edit.",
  differs: "This came out differently when the program was run again, so an edit to it cannot be checked.",
  slow: "Checking this edit took too long, so nothing was changed.",
  stopped: "This edit was given up, because something else came in between.",
  gone: "That output no longer exists."
};

// src/datesolve.js
var kids2 = (n) => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean);
function walk2(root3, see) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (see(n) !== false) stack.push(...kids2(n));
  }
}
function reads(root3) {
  const out = /* @__PURE__ */ new Set();
  walk2(root3, (n) => {
    if (n.t === "when") {
      if (!n.zone && !n.src.now) out.add(n.src);
      return false;
    }
    if (isDateOp(n)) return false;
  });
  return out;
}
function clocked(root3, clock) {
  let now2 = false, date = false;
  walk2(root3, (n) => {
    if (n.now || n.o?.now || n.t === "k" && !n.d && n.v >= clock && n.v < clock + 6e4) now2 = true;
    if (isDateOp(n)) date = true;
  });
  return now2 && date;
}
function touched(n, text) {
  if (typeof n.v !== "string") return [n];
  const d = diff(n.v, text), out = [];
  let at2 = 0;
  for (const p of flat(n)) {
    const a = at2, b = at2 += p.v.length;
    if (d.s === d.e ? a <= d.s && b >= d.s : a < d.e && b > d.s) out.push(p);
  }
  return out;
}
var local = {
  of: (t) => {
    const d = new Date(t);
    return [d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()];
  },
  to: (f) => {
    const d = new Date(2e3, 0, 1, ...f.slice(3));
    d.setFullYear(f[0], f[1], f[2]);
    d.setHours(...f.slice(3));
    return d.getMonth() === f[1] && d.getDate() === f[2] ? +d : NaN;
  }
};
var fixed = (off2) => ({
  of: (t) => {
    const d = new Date(t + off2);
    return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds()];
  },
  to: (f) => {
    const d = /* @__PURE__ */ new Date(0);
    d.setUTCFullYear(f[0], f[1], f[2]);
    d.setUTCHours(...f.slice(3));
    return d.getUTCMonth() === f[1] && d.getUTCDate() === f[2] ? +d - off2 : NaN;
  }
});
var utc = fixed(0);
var ZONES = [local, utc];
var upto = (a, b) => Array.from({ length: b - a + 1 }, (_, i2) => a + i2);
var uniq = (l) => [...new Set(l)];
function moments(t0, test, want) {
  const seen = /* @__PURE__ */ new Set(), hits = [];
  let left2 = 9e3;
  const near2 = (list2) => {
    list2 = uniq(list2).filter((t) => Number.isFinite(t) && t !== t0 && !seen.has(t)).sort((a, b) => Math.abs(a - t0) - Math.abs(b - t0));
    for (const t of list2) {
      if (left2-- < 0) return;
      seen.add(t);
      if (test(t)) {
        hits.push(t);
        return;
      }
    }
  };
  const nums = uniq((want.match(/\d+/g) || []).flatMap((s) => s.length === 8 ? [s.slice(0, 4), s.slice(4, 6), s.slice(6)] : s.length === 6 ? [s, s.slice(0, 2), s.slice(2, 4), s.slice(4)] : [s]).map(Number));
  const within5 = (a, b) => nums.filter((n) => n >= a && n <= b);
  const one = (f, i2, l) => l.map((x) => f.map((y, j) => j === i2 ? x : y));
  const all3 = (f, choices) => choices.reduce((rows, l, i2) => l ? rows.flatMap((r) => one(r, i2, uniq([f[i2], ...l]))) : rows, [f]);
  const years = (f) => [...within5(1e3, 9999), ...within5(0, 99).flatMap((n) => [1900 + n, 2e3 + n]), f[0] - 1, f[0] + 1];
  const hours = [0, 12, ...within5(0, 23), ...within5(1, 11).map((n) => n + 12)], sixty = within5(0, 59);
  const stages = [
    (f) => [[1, upto(0, 11)], [2, upto(1, 31)], [3, upto(0, 23)], [4, upto(0, 59)], [5, upto(0, 59)], [6, within5(0, 999)], [0, [...years(f), ...upto(f[0] - 150, f[0] + 150)]]].flatMap(([i2, l]) => one(f, i2, l)),
    (f) => all3(f, [years(f), upto(0, 11), within5(1, 31)]),
    (f) => all3(f, [, , , hours, sixty, sixty]),
    (f) => {
      const rows = all3(f, [within5(1e3, 9999), /[^\W\d_]{3}/.test(want) ? upto(0, 11) : within5(1, 12).map((n) => n - 1), within5(1, 31), hours, sixty]);
      return rows.length > 6e3 ? [] : rows;
    },
    (f) => [...upto(-400, 400).map((n) => [f[0], f[1], f[2] + n]), ...upto(-120, 120).map((n) => [f[0], f[1] + n, f[2]])].map(([y, m, d]) => {
      const c = new Date(Date.UTC(y, m, d));
      return m !== f[1] && c.getUTCDate() !== d ? null : [c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate(), ...f.slice(3)];
    }).filter(Boolean)
  ];
  for (const s of stages) {
    for (const z of ZONES) near2(s(z.of(t0)).map(z.to));
    if (hits.length) return uniq(hits);
  }
  near2([...upto(-48, 48).map((n) => t0 + n * 36e5), ...upto(-120, 120).map((n) => t0 + n * 6e4)]);
  return hits;
}
var MONTHS = "January February March April May June July August September October November December".split(" ");
var WEEK = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");
var like = (w, name) => {
  const x = w.length <= 3 ? name.slice(0, 3) : w.length === 4 && name !== "June" && name !== "July" && !MONTHS.includes(w) ? name.slice(0, 4) : name;
  return w === w.toUpperCase() ? x.toUpperCase() : w === w.toLowerCase() ? x.toLowerCase() : x;
};
var which = (list2, w) => w.length < 3 ? -1 : list2.findIndex((n) => n.toLowerCase().startsWith(w.toLowerCase()));
function respell3(s, to) {
  const from2 = Date.parse(s), zone = s.match(/([+-])(\d\d?):?(\d\d)$/), end = zone && /\d:\d/.test(s.slice(0, zone.index)) ? zone.index : s.length;
  const off2 = end < s.length ? (zone[1] === "-" ? -1 : 1) * (zone[2] * 60 + +zone[3]) * 6e4 : null;
  const head = s.slice(0, end), padded = /^\d{4}-\d\d\b/.test(s) || /(^|\D)0\d(\D|$)/.test(s);
  for (const z of off2 === null ? ZONES : [fixed(off2)]) {
    const a = z.of(from2), b = z.of(to), day = new Date(Date.UTC(b[0], b[1], b[2])).getUTCDay(), bits3 = head.split(/(\d+|[A-Za-z]+)/);
    const half = (h) => (h + 11) % 12 + 1;
    const ways = bits3.map((w, i2) => {
      if (!(i2 % 2)) return [w];
      if (/\D/.test(w)) {
        if (which(MONTHS, w) === a[1]) return [like(w, MONTHS[b[1]])];
        if (which(WEEK, w) >= 0) return [like(w, WEEK[day])];
        if (/^[ap]m$/i.test(w)) return [w[0] === w[0].toUpperCase() ? (b[3] < 12 ? "A" : "P") + w[1] : (b[3] < 12 ? "a" : "p") + w[1]];
        return [w];
      }
      const n = +w, put = (x) => padded && w.length > 1 ? String(x).padStart(w.length, "0") : String(x), out = [];
      if (n === a[0] && w.length > 2) out.push(String(b[0]).padStart(4, "0"));
      if (w.length < 3) {
        for (const [x, y] of [[a[1] + 1, b[1] + 1], [a[2], b[2]], [a[3], b[3]], [half(a[3]), half(b[3])], [a[4], b[4]], [a[5], b[5]]]) if (n === x) out.push(put(y));
      }
      if (w.length === 2 && n === a[0] % 100) out.push(put(b[0] % 100), String(b[0]));
      if (w.length === 3 && n === a[6]) out.push(String(b[6]).padStart(3, "0"));
      return uniq([...out, w]);
    });
    if (ways.reduce((n, l) => n * l.length, 1) > 4e3) continue;
    for (const l of ways.reduce((rows, l2) => rows.flatMap((r) => l2.map((x) => r + x)), [""])) if (Date.parse(l + s.slice(end)) === to) return l + s.slice(end);
  }
  const short3 = s.match(/^(.*?\d:\d\d)(?![\d:])/s), sec = new Date(to).getUTCSeconds();
  if (short3 && sec && to % 1e3 === 0) {
    const at2 = short3[1].length, l = respell3(s, to - sec * 1e3) ?? (from2 === to - sec * 1e3 ? s : null), m = l?.match(/^(.*?\d:\d\d)(?![\d:])/s);
    if (at2 && m) {
      const out = m[1] + ":" + String(sec).padStart(2, "0") + l.slice(m[1].length);
      if (Date.parse(out) === to) return out;
    }
  }
  return null;
}
var texts = (root3) => {
  const found = [];
  walk2(root3, (n) => {
    if (n.t === "op" && n.op === "Date.parse" && Number.isFinite(n.v)) found.push(n);
  });
  return found;
};
var rewrite = (q, to) => {
  const s = respell3(q.args[0].v, to), g = s === null ? [] : textGoals(q.args[0], s);
  return g.length === 1 && g[0].lit ? { ...g[0], date: true } : null;
};
function* written4(T, t, test) {
  for (const q of texts(T)) {
    const p = q === T ? null : plan(T, q), go = (x) => p ? p.run(x) : x, gap = t - T.v, l = local.of(q.v), steps = [0, 1, -1, 2, -2, 3, -3];
    const tries = p ? uniq(steps.flatMap((k) => [q.v + gap + k * 864e5, +new Date(l[0], l[1], l[2] + Math.round(gap / 864e5) + k, ...l.slice(3))])) : [t];
    const to = tries.find((x) => go(x) === t) ?? tries.find((x) => test(go(x)));
    const g = to === void 0 ? null : rewrite(q, to);
    if (g) yield g;
  }
}
function measured(goals) {
  const out = [];
  for (const { num: num2, target, accept } of goals) if (num2) for (const q of texts(num2)) {
    const x = solveLeaf(num2, q, target, accept), p = plan(num2, q);
    if (x === null) continue;
    const days = [0, 1, -1].flatMap((k) => ZONES.map((z) => {
      const f = z.of(q.v), d = new Date(Date.UTC(f[0], f[1], f[2] + Math.round((x - q.v) / 864e5) + k));
      return z.to([d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), ...f.slice(3)]);
    }));
    for (const to of uniq([...days, x])) {
      const g = to !== q.v && accept(p.run(to)) && rewrite(q, to);
      if (g) {
        out.push({ ...g, cost: to > q.v === target > num2.v ? 0 : 0.2 });
        break;
      }
    }
  }
  return out;
}
function wanted(n, want) {
  const out = [];
  for (const T of new Set(touched(n, want).flatMap((p) => [...reads(p)]))) {
    const p = plan(n, T), test = (t) => p.run(t) === want;
    if (Number.isFinite(T.v)) for (const t of moments(T.v, test, String(want))) out.push({ T, t, test });
  }
  return out;
}
function dateGoals(n, want, clock) {
  const parts = touched(n, want), today = parts.filter((p) => clocked(p, clock));
  if (today.length) return today.map((num2) => ({ num: num2 }));
  if (!parts.some((p) => reads(p).size)) return null;
  const found = wanted(n, want), at2 = found.map(({ T, t, test }) => ({ num: T, target: t, accept: (x) => x === t, test }));
  const near2 = at2.map((g) => ({ ...g, accept: (x) => Math.abs(x - g.target) < 31 * 864e5 && g.test(x) }));
  const goals = [...at2.map((g) => ({ ...g, whole: true })), ...near2.map((g) => ({ ...g, whole: true })), ...near2];
  for (const { T, t, test } of found) goals.push(...written4(T, t, test));
  if (goals.length) return goals;
  return (typeof n.v === "number" ? [{ num: n, target: want, accept: (x) => x === want }] : textGoals(n, want)).filter((g) => g.lit || reads(g.num).size !== 1);
}

// src/datewhy.js
var bits = (s) => String(s).split(/(\d+|\p{L}+)/u);
var digits3 = (s) => /^\d+$/.test(s);
var alike2 = (a, b) => digits3(a) && digits3(b) ? +a === +b : a.toLowerCase() === b.toLowerCase();
var UNITS = ["year", "month", "day of the month", "hour", "minutes", "seconds", "milliseconds"];
function meant(T, p, was, want) {
  const a = bits(was), w = bits(want);
  if (a.length !== w.length || a.some((x, i2) => !(i2 % 2) && x !== w[i2])) return null;
  const typed = (i2) => !alike2(a[i2], w[i2]);
  if (!a.some((_, i2) => i2 % 2 && typed(i2))) return String(was) === want ? null : { reads: String(was), same: true };
  const words3 = a.every((x, i2) => !(i2 % 2) || !typed(i2) || !digits3(w[i2]) && !digits3(x)), month = a.map((x, i2) => i2 % 2 === 1 && !digits3(x) && !typed(i2) && unit(T, p, was, i2)?.k === 1);
  const loose2 = words3 ? () => true : (i2) => !digits3(a[i2]) && !month[i2];
  const fits = (v) => {
    if (v === void 0) return false;
    const b = bits(v);
    return b.length === w.length && b.every((x, i2) => !(i2 % 2) || alike2(x, w[i2]) || !typed(i2) && loose2(i2));
  };
  const t = moments(T.v, (t2) => fits(p.run(t2)), want)[0];
  return t === void 0 ? null : { reads: String(p.run(t)), others: bits(p.run(t)).some((x, i2) => i2 % 2 && !typed(i2) && !alike2(x, a[i2])) };
}
function unit(T, p, was, i2) {
  const a = bits(was)[i2], n = +a, hits = [];
  for (const z of ZONES) {
    const f = z.of(T.v);
    for (let k = 0; k < 7; k++) for (const d of k === 3 ? [1, -1, 12, -12] : [1, -1, 2, -2]) {
      const t = z.to(f.map((x, j) => j === k ? x + d : x)), b = Number.isFinite(t) && t !== T.v && z.of(t).every((x, j) => j === k || x === f[j]) ? bits(p.run(t))[i2] : void 0;
      if (b === void 0 || b === a) continue;
      if (!digits3(a)) hits.push({ k: k === 1 ? 1 : k === 2 ? 7 : k === 3 ? 3 : -1, f });
      else if (k === 1 && (n === f[1] || n === f[1] + 1)) hits.push({ k, f, from: n - f[1], to: n - f[1] + 11 });
      else if (k === 2 && n === f[2]) hits.push({ k, f, from: 1, to: new Date(Date.UTC(f[0], f[1] + 1, 0)).getUTCDate() });
      else if (k === 2 && was === n && n === new Date(Date.UTC(f[0], f[1], f[2])).getUTCDay()) hits.push({ k: 7, f, from: 0, to: 6 });
      else if (k === 3 && n === f[3]) hits.push({ k, f, from: /[ap]\.?m\b/i.test(was) ? 1 : 0, to: /[ap]\.?m\b/i.test(was) ? 12 : 23 });
      else if (k === 3 && n === (f[3] + 11) % 12 + 1) hits.push({ k, f, from: 1, to: 12 });
      else if (k > 3 && n === f[k]) hits.push({ k, f, from: 0, to: k === 6 ? 999 : 59 });
      else if (k === 0 && (n === f[0] || n === f[0] % 100)) hits.push({ k, f });
      break;
    }
  }
  return hits.sort((x, y) => y.k - x.k)[0] || null;
}
var near = (s, i2) => s.length <= 90 ? s : (i2 > 30 ? "\u2026" : "") + s.slice(i2 > 30 ? i2 - 30 : 0, i2 + 60) + (i2 + 60 < s.length ? "\u2026" : "");
function impossible(T, p, was, want) {
  const m = meant(T, p, was, want), s = String(was);
  let c = 0;
  while (c < s.length && s[c] === want[c]) c++;
  if (m) return !m.others ? `A date like that reads \u201C${near(m.reads, c)}\u201D here, so type that instead.` : { reads: m.reads, reason: `Its parts have to agree. A date like that reads \u201C${near(m.reads, c)}\u201D here, so type that instead.` };
  const a = bits(was), w = bits(want), like2 = `A date is always written like \u201C${near(s, c)}\u201D here.`;
  if (a.length !== w.length) return like2;
  let day = 0;
  for (let i2 = 1; i2 < a.length; i2 += 2) if (!alike2(a[i2], w[i2])) {
    const x = unit(T, p, was, i2);
    if (!x) return `The \u201C${a[i2]}\u201D is not the day, the month or any other part of the date itself, so a new date can\u2019t change it.`;
    if (!digits3(a[i2])) return x.k === 7 ? `\u201C${w[i2]}\u201D is not a day of the week here.` : x.k === 1 ? `\u201C${w[i2]}\u201D is not a month here.` : x.k === 3 ? `\u201C${w[i2]}\u201D is not a half of the day here, like \u201C${a[i2]}\u201D.` : like2;
    if (!digits3(w[i2])) return like2;
    if (x.k === 2 && +w[i2] > 28 && +w[i2] <= 31) day = +w[i2];
    if (x.to === void 0 || +w[i2] >= x.from && +w[i2] <= x.to) continue;
    if (x.k === 2 && x.to < 31 && +w[i2] <= 31) return `That month has only ${x.to} days, and the parts of a date have to agree.`;
    return `That part is the ${x.k === 7 ? "day of the week" : UNITS[x.k]}, which ${x.k > 3 && x.k < 7 ? "go" : "goes"} from ${x.from} to ${x.to}.`;
  }
  return day ? `That month has no day ${day}, and the parts of a date have to agree.` : like2;
}
function dateWhy(n, want) {
  const parts = touched(n, want), from2 = parts.flatMap((p) => [...reads(p)]);
  if (!from2.length) return null;
  let at2 = null;
  for (const p of parts) walk2(p, (x) => {
    if (!at2 && isDateOp(x) && x.at) at2 = x.at;
  });
  if (!at2) return null;
  const found = wanted(n, want);
  if (!found.length) {
    const T = from2.find((T2) => Number.isFinite(T2.v));
    const no = T && impossible(T, plan(n, T), n.v, String(want));
    if (no?.reads) return { at: at2, ...no };
    return { at: at2, reason: no || "This is not a valid date, so there is no day to change." };
  }
  const moved = found.map(({ T, t }) => Math.min(...ZONES.map((z) => {
    const a = z.of(T.v), b = z.of(t);
    return a.filter((x, i2) => x !== b[i2]).length;
  })));
  return { at: at2, reason: Math.min(...moved) > 1 ? "That moves more than one part of it, and Backwrite found no single number or text in your code that does that. Try changing one part at a time." : "Backwrite found no single number or text in your code that moves it there." };
}

// src/reasons.js
var AP = Array.prototype;
var SP2 = String.prototype;
var TP = Object.getPrototypeOf(Uint8Array.prototype);
var all2 = (names4, ...from2) => new Set(names4.split(" ").flatMap((k) => from2.map((o) => o[k])).filter(Boolean));
var SEARCH = all2("indexOf lastIndexOf search", AP, SP2, TP);
var TEST = all2("findIndex findLastIndex", AP, TP);
var KEYS = all2("keys", AP, TP);
var PARTED = /^(resolvedOptions|formatToParts)$/;
var LAST = all2("lastIndexOf findLastIndex", AP, SP2, TP);
var SYMBOLS = new Set(Object.getOwnPropertyNames(Symbol).map((k) => Symbol[k]).filter((x) => typeof x === "symbol"));
function calledNote(f, r, at2) {
  if (typeof r !== "number" || !at2) return null;
  if (SEARCH.has(f) || TEST.has(f)) return { kind: "lost", at: at2, say(code2, on, is, show2) {
    const what = at2.arg && show2(at2.arg), where = at2.on && show2(at2.on);
    if (!what || !where) return `${is} a position, found by ${code2}${on}. It changes when what is searched changes.`;
    if (r === -1) return TEST.has(f) ? `${is} the -1 that means no item of ${where} passes ${what}${on}.` : `${is} the -1 that means ${what} was not found in ${where}${on}.`;
    return `${is} the place where ${TEST.has(f) ? `the ${LAST.has(f) ? "last" : "first"} item that passes ${what}` : what} was found in ${where}${on}. It changes when what is searched changes.`;
  } };
  return null;
}
var stepNote = (f, at2) => KEYS.has(f) && at2 ? { kind: "lost", at: at2, say: (code2, on, is, show2) => `${is} a position in ${at2.on ? show2(at2.on) : "a list"}, counted by ${code2}${on}. No number in your code sets it.` } : null;
var filled = (f, at2) => PARTED.test(f?.name) && at2 ? { kind: "outside", at: at2, say: (code2, on) => `The browser filled this in for ${code2}${on}. Your code doesn't set it.` } : null;
function readNote(v, name, r, at2) {
  const note2 = (kind, say) => ({ kind, at: at2, say });
  if (typeof v === "symbol") return name === "description" && SYMBOLS.has(v) ? note2("fixed") : null;
  if (v === Number && typeof r === "number") return note2("fixed");
  if (typeof v === "function" && typeof r === "string" && name === "name") return note2("name", (code2, on) => /\[native code\]/.test(rawText(v)) && !written(v) ? `This is the name of something built into JavaScript, read by ${code2}${on}.` : `This is the name of a function or class in your code, read by ${code2}${on}. Backwrite changes values, not those names.`);
  if (typeof v === "function" && typeof r === "number" && name === "length") return note2("count", (code2, on, is) => `${is} the number of parameters of a function, read by ${code2}${on}.`);
  if (v === null || typeof v !== "object") return null;
  if (v instanceof RegExp) return name === "lastIndex" ? note2("lost", (code2, on, is) => `${is} ${code2}${on}: the place where the pattern goes on searching. JavaScript moves it after each match.`) : name === "source" || name === "flags" ? note2("fixed", (code2, on) => `This is part of a search pattern, read by ${code2}${on}. Backwrite doesn't change patterns.`) : null;
  if (name === "index" && Array.isArray(v) && "input" in v) return note2("lost", (code2, on, is) => `${is} the place where the pattern was found, read by ${code2}${on}. It changes when the text that is searched changes.`);
  if (typeof r === "number" && /^byte(Offset|Length)$|^BYTES_PER_ELEMENT$/.test(name) && (ArrayBuffer.isView(v) || /ArrayBuffer\]$/.test(Object.prototype.toString.call(v)))) return note2("outside", (code2, on, is) => `${is} ${code2}${on}: a number of bytes that JavaScript works out by itself.`);
  return null;
}
var typeNote = (r, at2) => ({ kind: "fixed", at: at2, say: (code2, on) => `This is what kind of value it is, asked by ${code2}${on}. JavaScript has fixed names for that, such as \u201C${r}\u201D.` });
var engineNote = (at2) => ({ kind: "outside", at: at2, say: (code2, on) => `This is JavaScript's own error message, read by ${code2}${on}. It isn't written in your code.` });

// src/offers.js
var bits2 = (s) => String(s).split(/(\d+(?:\.\d+)?|\p{L}+)/u);
var number3 = (s) => /^\d/.test(s);
var alike3 = (a, b) => a === b || number3(a) && number3(b) && +a === +b;
var loose = (s) => s.replace(/\s+/g, " ");
function along(was, asked, says2) {
  if (says2 === asked || says2 === was) return 0;
  const a = bits2(was), b = bits2(asked), c = bits2(says2);
  let more = 0, typed = 0;
  if (a.length === b.length && a.length === c.length) {
    const fits = a.every((x, i2) => {
      if (!alike3(x, b[i2])) {
        typed++;
        return alike3(b[i2], c[i2]);
      }
      if (alike3(x, c[i2])) return true;
      if (i2 % 2) {
        more++;
        return true;
      }
      return loose(x) === loose(c[i2]);
    });
    if (fits && typed) return more;
  }
  const d = diff(was, asked), word = /[\p{L}\p{N}]/u;
  let { s, e } = d;
  while (s > 0 && word.test(was[s - 1])) s--;
  while (e < was.length && word.test(was[e])) e++;
  const old = was.slice(s, e), now2 = asked.slice(s, asked.length - (was.length - e)), n = old ? was.split(old).length - 1 : 0;
  return n > 1 && word.test(old) && was.split(old).join(now2) === says2 ? n - 1 : 0;
}
function offers(was, asked, tried) {
  if (typeof was !== "string") return [];
  const out = /* @__PURE__ */ new Map();
  for (const { c, says: says2, count: count2 } of tried) {
    if (typeof says2 !== "string" || count2 || says2.length > 2e3 || c.kind === "number" && String(c.to).replace(/\D/g, "").length > 12) continue;
    const more = along(was, String(asked), says2);
    if (more && !out.has(says2)) out.set(says2, { ...c, reads: says2, more_: more });
  }
  return [...out.values()].sort((a, b) => a.more_ - b.more_).slice(0, 3).map(({ more_, ...c }) => c);
}
function spelled(p, now2) {
  const x = human(now2), attempt8 = (f) => {
    try {
      return f();
    } catch {
      return void 0;
    }
  };
  const ways = p.t === "fmt" && !p.plain && typeof p.num.v === "number" ? [p.f] : p.t === "fn" ? p.args.filter((a) => typeof a.v === "number").map((a) => (y) => p.f(...p.args.map((b) => b === a ? y : b.v))) : [];
  if (Number.isFinite(x) && /\p{L}/u.test(p.v)) for (const f of ways) for (const y of [x, -x]) {
    const s = attempt8(() => f(y));
    if (typeof s === "string" && along(p.v, now2, s)) return s;
  }
  return null;
}
var root2 = (n) => {
  while (n.src && n.t !== "fmt") n = n.src;
  return n;
};
function zeros(node, shown3, typed) {
  const a = bits2(shown3), b = bits2(typed);
  if (!node || a.length !== b.length) return false;
  let at2 = 0, any = false;
  const spans2 = a.map((x) => [at2, at2 += x.length]), parts = [];
  at2 = 0;
  for (const p of flat(node)) parts.push([at2, at2 += p.v.length, p]);
  return a.every((x, i2) => {
    if (x === b[i2]) return true;
    if (!number3(x) || !number3(b[i2]) || +x !== +b[i2] || !x.startsWith(b[i2])) return false;
    const [from2, to] = [spans2[i2][0] + b[i2].length, spans2[i2][1]], made2 = parts.filter(([s, e]) => e > from2 && s < to).map(([, , p]) => root2(p));
    return any = made2.length > 0 && made2.some((p) => p.t === "fmt" && !p.plain);
  }) && any;
}
var uses = (node, has) => new Set(flat(node).filter(has).map((p, i2) => root2(p).t === "fmt" ? root2(p) : i2)).size;

// src/nearly.js
var LETTER = /\p{L}/u;
var texts2 = (lits) => lits.filter((l) => typeof l.value === "string" && l.kind !== "key" && l.value.length <= 5e3);
function homes2(lits, old, text) {
  const d = diff(old, text), out = [], low = (s) => {
    const r = s.toLowerCase();
    return r.length === s.length ? r : s;
  }, seen = low(old);
  for (const l of texts2(lits)) {
    const v = l.value;
    if (v.length < 4 || !LETTER.test(v) || v.length > old.length + 200) continue;
    for (let i2 = seen.indexOf(low(v)), n = 0; i2 >= 0 && n < 20; i2 = seen.indexOf(low(v), i2 + 1), n++) {
      if (i2 > d.s || i2 + v.length < d.e) continue;
      let now2 = text.slice(i2, text.length - (old.length - i2 - v.length));
      if (old.slice(i2, i2 + v.length) !== v) now2 = v === v.toLowerCase() ? now2.toLowerCase() : v === v.toUpperCase() ? now2.toUpperCase() : now2;
      if (now2 && now2 !== v) out.push([l, now2, v.length]);
      break;
    }
  }
  return out.sort((a, b) => b[2] - a[2]).slice(0, 4);
}
function follow(root3, text, goals) {
  const parts = flat(root3), d = diff(root3.v, text), out = [];
  if (parts.length < 2) return out;
  let at2 = 0;
  const from2 = parts.map((p) => {
    const x = at2;
    at2 += p.v.length;
    return x;
  }), end = (i2) => from2[i2] + parts[i2].v.length;
  const first = parts.findIndex((p, i2) => end(i2) > d.s), last2 = parts.findLastIndex((p, i2) => from2[i2] < d.e);
  if (first < 0 || last2 <= first) return out;
  const k = text.indexOf(parts[first + 1].v, from2[first] + 1), to = text.length - (root3.v.length - end(last2)), b = text.lastIndexOf(parts[last2 - 1].v, to - 1 - parts[last2 - 1].v.length);
  if (k > 0) out.push([parts[first], text.slice(from2[first], k)]);
  if (b >= 0) out.push([parts[last2], text.slice(b + parts[last2 - 1].v.length, to)]);
  return out.filter(([p, now2]) => now2 && now2 !== p.v).flatMap(([p, now2]) => goals(p, now2));
}
var chosen = (c) => c.kind === "number" && !c.inText && !c.more?.length && c.leaf?.t === "lit" && Number.isInteger(c.from) && c.from !== 0 && /^(data|named|arg|setting)$/.test(c.role) && !(c.lit.begins && Math.abs(c.from) <= 1) && !c.lit.turns && !c.lit.tally;
function* hunt2(x0, y0, want) {
  let left2 = 14;
  const ask = function* (x) {
    left2--;
    const y = yield x;
    return y;
  };
  let dir = 0, near2 = x0, far = null;
  for (const s of [1, -1]) {
    const y = yield* ask(x0 + s);
    if (y === want) return x0 + s;
    if (Number.isFinite(y) && y !== y0 && y > y0 === want > y0) {
      dir = s;
      near2 = x0 + s;
      if (y > want === want > y0) return null;
      break;
    }
  }
  if (!dir) return null;
  for (let step2 = 2; left2 > 0; step2 *= 2) {
    const x = near2 + dir * step2, y = yield* ask(x);
    if (y === want) return x;
    if (!Number.isFinite(y) || y > want === want > y0) {
      far = x;
      break;
    }
    near2 = x;
  }
  while (far !== null && left2 > 0 && Math.abs(far - near2) > 1) {
    const x = Math.round((near2 + far) / 2), y = yield* ask(x);
    if (y === want) return x;
    if (!Number.isFinite(y) || y > want === want > y0) far = x;
    else near2 = x;
  }
  return null;
}
function* aside(x0, old, text) {
  const NUM = /-?\d+(?:\.\d+)?/g, bare2 = (s) => s.replace(NUM, "#"), nums = (s) => (s.match(NUM) || []).map(Number), was = nums(old), want = nums(text);
  const off2 = want.map((n, i2) => n !== was[i2] ? i2 : -1).filter((i2) => i2 >= 0), k = off2[0];
  if (bare2(old) !== bare2(text) || off2.length !== 1 || was.length < 2 || ![...was, ...want].every(Number.isInteger)) return null;
  const up = want[k] > was[k], seen = /* @__PURE__ */ new Map();
  let left2 = 34;
  const ask = function* (x) {
    if (!seen.has(x)) {
      left2--;
      const v = yield x;
      seen.set(x, typeof v === "string" && bare2(v) === bare2(old) ? { v, n: nums(v) } : null);
    }
    return seen.get(x);
  };
  const past = (r) => !r || (up ? r.n[k] >= want[k] : r.n[k] <= want[k]);
  for (const dir of [1, -1]) {
    let near2 = x0, far = null;
    for (let step2 = 1; step2 <= 4096 && far === null && left2 > 8; step2 *= 2) {
      const r2 = yield* ask(x0 + dir * step2);
      if (r2 && (up ? r2.n[k] < was[k] : r2.n[k] > was[k])) break;
      if (past(r2)) far = x0 + dir * step2;
      else near2 = x0 + dir * step2;
    }
    while (far !== null && Math.abs(far - near2) > 1 && left2 > 4) {
      const x = Math.round((near2 + far) / 2);
      if (past(yield* ask(x))) far = x;
      else near2 = x;
    }
    const r = far !== null && (yield* ask(far));
    if (!r || r.n[k] !== want[k]) continue;
    if (r.v === text) return far;
    for (const d of new Set(want.map((n, i2) => n - r.n[i2]).filter(Boolean).flatMap((d2) => [d2, -d2]))) if (left2 > 0 && (yield* ask(far + d))?.v === text) return far + d;
  }
  return null;
}
function reader(old, text) {
  const d = diff(old, text), digit = /[\d.]/;
  let s = d.s, e = d.e;
  while (s > 0 && digit.test(old[s - 1])) s--;
  if (/[-\u2212]/.test(old[s - 1] ?? "") && !/[\w)]/.test(old[s - 2] ?? "")) s--;
  while (e < old.length && digit.test(old[e])) e++;
  const before2 = old.slice(0, s), after = old.slice(e), num2 = (t) => /^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/.test(t) ? Number(t) : NaN;
  return (v) => {
    v = String(v);
    return v.length >= before2.length + after.length && v.startsWith(before2) && v.endsWith(after) ? num2(v.slice(before2.length, v.length - after.length)) : NaN;
  };
}
var ABC = "abcdefghijklmnopqrstuvwxyz";
function letters2(lits, old, text) {
  const d = diff(old, text), out = [];
  for (const l of texts2(lits)) {
    const v = l.value, n = v.length;
    if (n < 3 || !LETTER.test(v) || n > old.length || n > 400) continue;
    for (let s = Math.max(0, d.e - n); s <= Math.min(d.s, old.length - n) && out.length < 3; s++) for (const turned of [false, true]) {
      const seen = /* @__PURE__ */ new Map(), back = /* @__PURE__ */ new Map(), w = turned ? [...old.slice(s, s + n)].reverse().join("") : old.slice(s, s + n);
      if (w === v && !turned || w.length !== n || ![...w].every((c, i2) => (seen.get(v[i2]) ?? c) === c && (back.get(c) ?? v[i2]) === v[i2] && (seen.set(v[i2], c), back.set(c, v[i2])))) continue;
      if ([...seen.keys()].filter((c) => LETTER.test(c)).length < 3) continue;
      const after = old.slice(s + n), asked = text.slice(s, text.length - after.length), sets = /[a-z]/.test(v) ? [ABC, ABC.toUpperCase()] : [ABC.toUpperCase(), ABC];
      const probe = [...new Set(v + sets.join("") + "0123456789")].join("");
      out.push({ lit: l, probe, solve(says2) {
        if (typeof says2 !== "string" || !says2.startsWith(old.slice(0, s)) || !says2.endsWith(after) || says2.length !== s + probe.length + after.length) return null;
        let m = [...says2.slice(s, s + probe.length)];
        if (turned) m.reverse();
        const was = /* @__PURE__ */ new Map();
        m.forEach((c, i2) => {
          if (!was.has(c)) was.set(c, probe[i2]);
        });
        const now2 = [...asked].map((c) => was.get(c));
        if (turned) now2.reverse();
        return now2.length && now2.every((c) => c !== void 0) ? now2.join("") : null;
      } });
      break;
    }
  }
  return out;
}
var numerals = (lits) => texts2(lits).filter((l) => /^[-+\d]{3,16}$/.test(l.value) && signs(l.value).length < 5 && signs(l.value).length > 1 && l.value.length * (signs(l.value).length - 1) <= 32);
var signs = (v) => [...new Set(/^[01]+$/.test(v) ? "01" : v)];
function* numeral(v, now2, want) {
  const all3 = signs(v), worth = [...v].map(() => []), groups = /* @__PURE__ */ new Map();
  for (let i2 = v.length - 1; i2 >= 0; i2--) for (const s of all3) if (s !== v[i2]) {
    const got = (yield v.slice(0, i2) + s + v.slice(i2 + 1)) - now2;
    if (!Number.isFinite(got) || !got) return null;
    worth[i2].push([s, got]);
    const k = v[i2] + s;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push([i2, Math.abs(got)]);
  }
  let base = 0;
  for (const g of groups.values()) for (let j = 1; j < g.length; j++) {
    const r = (g[j][1] / g[j - 1][1]) ** (1 / (g[j - 1][0] - g[j][0]));
    if (!(r >= 1.99 || r <= 0.51) || base && Math.abs(r - base) > 1e-6 * r) return null;
    base = r;
  }
  if (!base) return null;
  let ways = /* @__PURE__ */ new Map([[0, ["", 0]]]);
  for (const [i2, c] of [...v].entries()) {
    const next2 = /* @__PURE__ */ new Map(), put = (sum3, text, n) => {
      const old = next2.get(sum3);
      if (!old || old[1] > n) next2.set(sum3, [text, n]);
    };
    for (const [sum3, [text, n]] of ways) {
      put(sum3, text + c, n);
      for (const [s, w] of worth[i2]) put(sum3 + w, text + s, n + 1);
    }
    if (next2.size > 2e4) return null;
    ways = next2;
  }
  return ways.get(want - now2)?.[0] ?? null;
}
var intact = (before2, after) => before2.size === after.size && [...before2].every(([k, v]) => after.has(k) && !(/\b(undefined|NaN)\b/.test(after.get(k)) && !/\b(undefined|NaN)\b/.test(v)));
var short = (s, n = 44) => {
  s = String(s).replace(/\s*\n\s*/g, " \u23CE ");
  return s.length > n ? s.slice(0, n - 1) + "\u2026" : s;
};
function around3(says2, asked) {
  says2 = String(says2);
  if (says2.length <= 50) return short(says2, 60);
  const { s } = diff(says2, String(asked)), from2 = Math.max(0, Math.min(s - 18, says2.length - 44));
  return (from2 ? "\u2026" : "") + short(says2.slice(from2), 46);
}
var off = (says2, asked) => {
  const d = diff(says2, asked);
  return Math.max(d.e - d.s, d.mid.length);
};
function filled2(root3, d) {
  let at2 = 0;
  for (const p of flat(root3)) {
    const a = at2;
    at2 += p.v.length;
    if (p.t === "pad" && a <= d.s && at2 >= d.e && p.pad) return { fill: p.pad, width: p.v.length };
  }
  const stack = [root3], seen = /* @__PURE__ */ new Set();
  while (stack.length && seen.size < 2e3) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.whole?.side) return { fill: " ", width: n.v.length, whole: true };
    if (n.t === "pad" && n.pad) return { fill: n.pad, width: n.v.length };
    if (n.t === "cat") stack.push(...n.parts);
    else if (n.t === "sub") stack.push(n.src);
  }
  return null;
}
function whyNot(root3, old, asked, tried, name) {
  const num2 = typeof old === "number", text = String(asked), was = String(old);
  const to = (c) => c.kind === "number" ? String(c.to) : `\u201C${around3(c.to, c.from)}\u201D`, change2 = (c) => `Changing ${c.inText ? `the ${c.from} in ` : ""}${name(c.lit)} to ${to(c)}`;
  const ran = tried.filter((t2) => t2.says !== void 0);
  if (!ran.length) {
    const t2 = tried.find((t3) => t3.error) || tried[0];
    if (!t2) return null;
    if (t2.error === void 0) return `${change2(t2.c)} doesn't work: this would not be shown any more.`;
    if (/^It no longer ends/.test(t2.error)) return `${change2(t2.c)} makes the program run without end, so it cannot reach that value.`;
    if (/^Stopped: /.test(t2.error)) return `${change2(t2.c)} makes the program run far longer than it does now, so Backwrite stopped it.`;
    return `${change2(t2.c)} makes the program fail: \u201C${short(t2.error, 80).replace(/\.$/, "")}\u201D.`;
  }
  if (num2) {
    const far = (t3) => Math.abs(Number(t3.says) - Number(asked)), t2 = ran.reduce((a, b) => far(b) < far(a) ? b : a);
    if (typeof t2.says === "number" && far(t2) <= 1e-6 * Math.max(1, Math.abs(asked))) return `With ${name(t2.c.lit)} at ${to(t2.c)} this reads ${t2.says}. That is close, but Backwrite found nothing that gives exactly ${asked}.`;
    return `${change2(t2.c)} cannot reach that: this would read ${around3(t2.says, text)}.${rounds(t2)}`;
  }
  const t = ran.reduce((a, b) => off(String(b.says), text) < off(String(a.says), text) ? b : a), says2 = String(t.says);
  if (says2 === was) return `${change2(t.c)} makes no difference in the end: this still reads \u201C${around3(says2, text)}\u201D.${rounds(t)}`;
  if (t.count) return `${change2(t.c)} also changes how many things are shown.${rounds(t)}`;
  const pad2 = root3 && filled2(root3, diff(was, text)), bare2 = (s) => s.split(pad2.fill[0]).join("");
  if (pad2 && bare2(says2) === bare2(text)) return `The code fills this up to a fixed width${pad2.whole ? "" : ` of ${pad2.width}`}, so with ${name(t.c.lit)} at ${to(t.c)} it reads \u201C${around3(says2, text)}\u201D. Type it that way, with the filling.`;
  const more = along(was, text, says2), n = root3 && more ? uses(root3, (p) => allLits(p).has(t.c.lit.id)) : 0;
  return `${change2(t.c)} ${n > 1 ? `changes more than that, because it is used in ${n} parts of this text` : more ? "changes more than that" : "cannot reach that"}: it would read \u201C${around3(says2, text)}\u201D.${rounds(t)}`;
}
var rounds = (t) => t.turns ? " The loops in the code would also run a different number of times." : "";
var BITS2 = /^(&|\||\^|<<|>>|>>>|~)$/;
function mixed(parts) {
  parts = parts.filter((p) => p.t !== "lit" && p.t !== "k").slice(0, 8);
  if (parts.length < 2) return false;
  const sets = parts.map(allLits), shared = [...sets[0]].filter((i2) => sets.every((s) => s.has(i2)));
  if (!shared.length) return false;
  const seen = /* @__PURE__ */ new Set(), stack = [parts[0]];
  let bits3 = 0;
  while (stack.length && bits3 < 8) {
    const n = stack.pop();
    if (!(n instanceof N) || seen.has(n)) continue;
    seen.add(n);
    if (n.t === "op" && BITS2.test(n.op)) bits3++;
    stack.push(...kids(n));
  }
  if (bits3 < 8) return false;
  const tries = leaves(parts[0]).filter((l) => l.t === "lit" && Number.isInteger(l.v) && shared.includes(l.id)).slice(0, 12);
  let all3 = 0;
  for (const l of tries) if (parts.every((p) => moves(p, l, l.v + 1)) && ++all3 > 1) return true;
  return false;
}
function picked(parts, lits) {
  const p = parts[0]?.src;
  return parts.length > 1 && p?.t === "lit" && parts.every((q, i2) => q.t === "sub" && q.src === p && q.v.length === 1) && parts.some((q, i2) => i2 && q.s !== parts[i2 - 1].e) ? lits[p.id] : null;
}

// src/explain.js
var isPrim2 = (x) => typeof x === "number" || typeof x === "bigint" || typeof x === "string" || typeof x === "boolean";
var isObj2 = (x) => x !== null && typeof x === "object" && !(x instanceof N);
var isNative = (f) => {
  try {
    return /\[native code\]/.test(rawText(f));
  } catch {
    return false;
  }
};
var AP2 = Array.prototype;
var PASS = /* @__PURE__ */ new Set([AP2.pop, AP2.shift, AP2.find, AP2.findLast, AP2.at, AP2.reduce, AP2.reduceRight, AP2.join, Map.prototype.get, WeakMap.prototype.get, Reflect.get, Reflect.apply, Function.prototype.call, Function.prototype.apply, Object.prototype.valueOf]);
var PLACES = /* @__PURE__ */ new Set([AP2.map, AP2.forEach, AP2.flatMap]);
var NAMES2 = /* @__PURE__ */ new Set([Object.keys, Object.getOwnPropertyNames, Reflect.ownKeys]);
var BUILTIN = [RegExp, Map, Set, ArrayBuffer, DataView, Date, Error, Promise, Function];
var origin = (v, o) => Object.assign(new N("origin", v), { o });
var plainObj = (x) => x !== null && typeof x === "object" && (Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype);
function label(v, o, seen = /* @__PURE__ */ new Map()) {
  if (isPrim2(v)) return origin(v, o);
  if (!plainObj(v)) return v;
  if (seen.has(v)) return seen.get(v);
  const copy2 = Array.isArray(v) ? [] : {};
  seen.set(v, copy2);
  for (const k of Object.keys(v)) copy2[k] = label(v[k], o, seen);
  return copy2;
}
function addLabels({ rt, ours, mine, special, timeOf }, { sites, marks, force }) {
  const base = { ...rt }, dates = /* @__PURE__ */ new WeakMap(), fed = /* @__PURE__ */ new WeakMap(), thrown = /* @__PURE__ */ new WeakSet(), choices = /* @__PURE__ */ new Map();
  let cur = null, counting = null;
  const mark2 = (m) => m === void 0 ? cur : marks[m];
  const loose2 = (x) => isPrim2(x);
  const known3 = (x) => x instanceof N || plainObj(x) && deep(x) !== x || ArrayBuffer.isView(x);
  const decide = (key, at2, val) => {
    let c = choices.get(key);
    if (!c) choices.set(key, c = { at: at2, seq: [] });
    const f = force?.get(key);
    if (f && c.seq.length < f.length) val = f[c.seq.length];
    if (c.seq.length < 1e5) c.seq.push(val);
    return val;
  };
  const dated = (x, hint) => x instanceof Date && dates.has(x) && !timeOf(x) ? origin(hint === "number" ? +x : String(x), dates.get(x)) : x;
  function inside5(r, o, seen = /* @__PURE__ */ new Set()) {
    if (seen.has(r)) return;
    seen.add(r);
    for (const k of Object.keys(r)) {
      if (loose2(r[k])) r[k] = origin(r[k], o);
      else if (plainObj(r[k])) inside5(r[k], o, seen);
    }
  }
  function called2(r, f, self, a, at2) {
    if (typeof f !== "function" || ours(f) || PASS.has(f)) return r;
    if (NAMES2.has(f) && Array.isArray(r)) return r.map((x) => typeof x === "string" ? origin(x, { kind: "name", at: at2 }) : x);
    if (f === Object.entries) {
      for (const e of r) if (loose2(e[0])) e[0] = origin(e[0], { kind: "name", at: at2 });
      return r;
    }
    const all3 = [self, ...a], date = all3.find((x) => x instanceof Date && dates.has(x));
    const note2 = loose2(r) && calledNote(f, r, at2);
    if (note2) return origin(r, note2);
    if (loose2(r) && self instanceof Error && !thrown.has(self) && f === Error.prototype.toString) return origin(r, engineNote(at2));
    if (f === Error || Object.getPrototypeOf(f) === Error) thrown.add(r);
    const keys = isObj2(r) && stepNote(f, at2);
    if (keys) {
      fed.set(r, keys);
      return r;
    }
    const set = plainObj(r) && filled(f, at2);
    if (set) {
      inside5(r, set);
      return r;
    }
    if (isObj2(self) && fed.get(self)?.say && plainObj(r)) {
      inside5(r, fed.get(self));
      return r;
    }
    if (fed.has(Object(self)) && loose2(r)) return origin(r, { kind: "lost", at: at2 });
    if (loose2(r)) {
      const nth = all3.filter(known3);
      if (nth.length && nth.every((x) => x.o?.nth)) return origin(r, nth[0].o);
      if (f === Math.random || f.name === "randomUUID") return origin(r, { kind: "random", at: at2 });
      if (f === Date.now || f === Date || f.name === "now" && isNative(f)) return origin(r, { kind: "date", now: true, at: at2 });
      if (date) return origin(r, dates.get(date));
      if (f === AP2.push || f === AP2.unshift) return origin(r, { kind: "count", at: at2, onto: true });
      if (!isNative(f) && !a.some(ArrayBuffer.isView)) return special.has(f) ? r : origin(r, { kind: "outside", at: at2 });
      if (typeof r === "boolean" && (Array.isArray(self) || all3.some(known3) || self instanceof Set || self instanceof Map)) return origin(r, { kind: "comparison", at: at2 });
      return all3.some(known3) || Array.isArray(self) ? origin(r, { kind: "lost", at: at2 }) : r;
    }
    if (plainObj(r) && (!special.has(f) || f === RegExp.prototype.exec || f === JSON.parse || f.name === "structuredClone") && isNative(f) && all3.some(known3)) {
      inside5(r, { kind: "lost", at: at2 });
    }
    if (isObj2(r) && / Iterator\]$/.test(Object.prototype.toString.call(r)) && !special.has(f) && isNative(f) && all3.some(known3)) fed.set(r, at2);
    return r;
  }
  function* handed(x, o) {
    for (const e of x) {
      if (loose2(e)) yield origin(e, o);
      else {
        if (plainObj(e)) inside5(e, o);
        yield e;
      }
    }
  }
  function* marked(x, at2) {
    const tag = Object.prototype.toString.call(x), set = tag.includes("Set"), o = { kind: "lost", at: at2, via: set ? "set" : "map" };
    for (const e of base.it(x)) {
      if (loose2(e)) yield origin(e, o);
      else if (!set && Array.isArray(e) && loose2(e[0])) yield [origin(e[0], o), ...e.slice(1)];
      else yield e;
    }
  }
  function hostGetter(o, k) {
    if (BUILTIN.some((C) => o instanceof C) || ArrayBuffer.isView(o)) return false;
    for (let p = o; p; p = Object.getPrototypeOf(p)) {
      const d = Object.getOwnPropertyDescriptor(p, k);
      if (d) return !!d.get && isNative(d.get);
    }
    return false;
  }
  const named = (r, at2) => {
    if (r instanceof N) {
      for (const p of flat(r)) if (p.t === "k") p.json = at2;
    }
    return r;
  };
  const during = (at2, go) => {
    const old = cur;
    cur = at2;
    try {
      return go();
    } finally {
      cur = old;
    }
  };
  const lostAt = (at2) => at2.say ? at2 : { kind: "lost", at: at2 };
  Object.assign(rt, {
    type: (x, m) => {
      const r = base.type(x);
      return m === void 0 ? r : origin(r, typeNote(r, marks[m]));
    },
    t(x, m) {
      const v = !!u(x);
      return m === void 0 ? v : decide("m" + m, marks[m], v);
    },
    not: (x, m) => origin(!u(x), { kind: "comparison", at: marks[m] }),
    fixed: (v, m, c, was) => origin(v, c === void 0 ? { kind: "fixed", at: marks[m] } : { kind: "branch", at: marks[c], was }),
    name: (v, m) => v instanceof N ? v : origin(v, { kind: "name", at: marks[m] }),
    B(o, a, b, m) {
      if (m === void 0) {
        const h = o === "+" ? "string" : "number";
        return base.B(o, dated(a, h), dated(b, h));
      }
      return origin(decide("m" + m, marks[m], base.B(o, a, b)), { kind: "comparison", at: marks[m] });
    },
    inc(x, d, m) {
      const r = base.inc(x, d);
      if (r instanceof N) r.steps = m === void 0 ? counting : marks[m];
      return r;
    },
    once(x, d, m) {
      const r = base.once(x, d);
      if (r instanceof N) r.steps = marks[m];
      return r;
    },
    upd(o, k, d, prefix, s, m) {
      const old = counting;
      counting = marks[m];
      try {
        return base.upd(o, k, d, prefix, s);
      } finally {
        counting = old;
      }
    },
    U: (o, a) => base.U(o, dated(a, "number")),
    T: (ids, xs) => base.T(ids, xs.map((x) => dated(x, "string"))),
    get(o, k, m) {
      const r = base.get(o, k), v = u(o), name = u(k);
      if (fed.has(Object(v)) && isObj2(r) && !Array.isArray(r)) fed.set(r, true);
      if (m !== void 0 && name === "index" && r instanceof N && r.t === "origin") {
        const o2 = readNote(v, name, r.v, marks[m]);
        if (o2) r.o = o2;
      }
      if (m === void 0 || !loose2(r) || v == null) return r;
      const at2 = marks[m];
      if (name === "length" && (typeof v === "string" || Array.isArray(v) || ArrayBuffer.isView(v))) return origin(r, { kind: "count", at: at2, letters: typeof v === "string" });
      if (name === "size" && (v instanceof Map || v instanceof Set)) return origin(r, { kind: "count", at: at2 });
      const note2 = readNote(v, name, r, at2);
      if (note2) return origin(r, note2);
      if (/^(message|name)$/.test(name) && v instanceof Error && !thrown.has(v)) return origin(r, engineNote(at2));
      if (v === Math) return origin(r, { kind: "fixed", at: at2 });
      if (fed.has(Object(v))) return origin(r, { kind: "lost", at: at2 });
      return (typeof v === "object" || typeof v === "function") && hostGetter(v, name) ? origin(r, { kind: "outside", at: at2 }) : r;
    },
    it: (x, m) => isObj2(x) && (fed.get(x)?.start ?? fed.get(x)?.say) !== void 0 ? handed(x, lostAt(fed.get(x))) : /^\[object (Set|Map)( Iterator)?\]$/.test(Object.prototype.toString.call(x)) ? marked(x, mark2(m)) : base.it(x),
    // A text handed to eval: what is written in it is not in the source as code.
    did: (h, r) => called2(base.did(h, r), eval, void 0, [h.text], sites[h.s]),
    lost: (v, s) => origin(v, { kind: "lost", at: sites[s] }),
    X: (l, xs) => base.X(l, xs.map((x) => dated(x, "string"))),
    call: (f, a, s) => during(sites[s], () => called2(base.call(f, a, s), f, void 0, a, sites[s])),
    callm(o, k, a, s) {
      return during(sites[s], () => {
        const v = u(o), f = v?.[u(k)];
        if ((f === AP2.filter || f === AP2.some || f === AP2.every || f === AP2.find) && typeof a[0] === "function") {
          const g2 = a[0];
          a = [function(...x) {
            return decide("s" + s, sites[s], !!u(rt.sup(g2, this, x)));
          }, ...a.slice(1)];
          mine.set(a[0], true);
        }
        const g = f === Array.from ? a[1] : PLACES.has(f) ? a[0] : null;
        if (typeof g === "function" && !isNative(g)) {
          const own4 = function(...x) {
            if (typeof x[1] === "number") x[1] = origin(x[1], { kind: "count", nth: u(k), at: sites[s] });
            return rt.sup(g, this, x);
          };
          mine.set(own4, true);
          a = f === Array.from ? [a[0], own4, ...a.slice(2)] : [own4, ...a.slice(1)];
        }
        const r = base.callm(o, k, a, s);
        if (r instanceof N && r.t === "op" && (f === Math.max || f === Math.min)) {
          r.at = sites[s];
          return r;
        }
        if (f === JSON.stringify && r instanceof N) return named(r, sites[s]);
        return called2(r, f, o, a, sites[s]);
      });
    },
    // A class of the program's own that extends Date.
    built(x, a) {
      const r = base.built(x, a), n = r instanceof Date && timeOf(r);
      if (n) {
        if (n.now) {
          n.t = "origin";
          n.o ??= { kind: "date", now: true, at: cur };
        } else n.at ??= cur;
        if (cur) dates.set(r, n.o || { kind: "date", at: cur });
      }
      return r;
    },
    new(C, a, s, m) {
      const x = during(mark2(m), () => base.new(C, a, s));
      if (x instanceof Error) thrown.add(x);
      if (C === Date) {
        const n = timeOf(x), o = n?.o?.kind === "date" ? n.o : a[0] instanceof Date && dates.get(a[0]) || { kind: "date", now: !a.length, at: mark2(m) };
        if (n?.now) {
          n.t = "origin";
          n.o ??= o;
        } else if (n) n.at ??= o.at;
        dates.set(x, o);
      } else if (isObj2(x) && !ours(C) && !plainObj(x) && !BUILTIN.some((B) => x instanceof B) && a.some(known3)) fed.set(x, true);
      return x;
    }
  });
  return { dates, choices };
}
function onlyLabels(n) {
  const seen = /* @__PURE__ */ new Set(), stack = [n];
  while (stack.length) {
    const x = stack.pop();
    if (seen.has(x)) continue;
    seen.add(x);
    if (x.t === "lit") return false;
    stack.push(...kids3(x));
  }
  return true;
}
var kids3 = (n) => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean);
function find(root3, want) {
  const seen = /* @__PURE__ */ new Set(), stack = [root3], out = [];
  while (stack.length) {
    const x = stack.pop();
    if (seen.has(x)) continue;
    seen.add(x);
    if (want(x)) out.push(x);
    stack.push(...[...kids3(x)].reverse());
  }
  return out;
}
function snippet(text) {
  let s = text.replace(/\s+(?=\??\.[a-zA-Z_$])/g, "").replace(/\s+/g, " ");
  if (s.length > 34) {
    let out = "", depth2 = 0, q = "";
    for (let i2 = 0; i2 < s.length; i2++) {
      const c = s[i2];
      if (q) {
        if (c === "\\") {
          if (!depth2) out += c + (s[i2 + 1] ?? "");
          i2++;
          continue;
        }
        if (c === q) q = "";
      } else if (/["'`]/.test(c)) q = c;
      else if (c === "(" && !depth2++) {
        out += s[i2 + 1] === ")" ? "(" : "(\u2026";
        continue;
      } else if (c === ")" && depth2 && !--depth2) {
        out += ")";
        continue;
      }
      if (!depth2) out += c;
    }
    s = out.length > 60 ? out.slice(0, 59) + "\u2026" : out;
  }
  return "`" + s.replace(/`/g, "'") + "`";
}
function place(source2, at2) {
  return { line: source2.slice(0, at2.start).split("\n").length, start: at2.start, end: at2.end, text: source2.slice(at2.start, at2.end) };
}
var and = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
var nameLit = (source2, l) => `${l.label ? snippet(l.label) : snippet(l.raw)} (line ${place(source2, l).line})`;
function sayOrigin(source2, o, direct) {
  const w = o.at && place(source2, o.at), code2 = w && snippet(w.text), on = w ? ` (line ${w.line})` : "";
  const is = direct ? "This is" : "This is worked out from";
  let reason;
  if (o.far) return { kind: "lost", reason: `${is} so many steps, each using the last one again, that Backwrite can't follow them back to a number in your code.`.replace("This is so", "This took so") };
  if (!w) return o.kind === "code" ? { kind: "code", reason: "This is the text of a function that is not in your code." } : null;
  if (o.say) {
    const reason2 = o.say(code2, on, is, ([a, b]) => snippet(source2.slice(a, b)));
    return { kind: o.kind, reason: reason2, where: w };
  }
  switch (o.kind) {
    case "code":
      reason = o.own ? `This is the text of a function in your code (line ${w.line}). Change it there; here Backwrite only changes numbers and text inside it.` : `This is the text of a function that is not in your code, asked for by ${code2}${on}.`;
      break;
    case "count": {
      const of = o.at.of ? snippet(source2.slice(...o.at.of).replace(o.onto ? /\s*\??\.\s*(push|unshift)$/ : /$^/, "")) : null;
      reason = o.nth ? `${is} the place of an item in the list, counted by \`${o.nth}\`${on}. That number is not written in your code.` : o.when !== void 0 ? `${is} a count of how often ${code2}${on} is ${o.when}.` : o.steps ? `${is} a count, kept by ${code2}${on}. It changes when that runs more or fewer times.` : !of ? `${is} a count, given back by ${code2}${on}. It changes when there are more or fewer of them.` : o.letters ? `${is} the number of letters in ${of}${on}. To change it, change that text.` : `${is} a count of ${of}${on}. It changes when there are more or fewer of them.`;
      break;
    }
    case "comparison":
      reason = `${is} the yes/no answer to ${code2}${on}, so what can change is what goes into it.`;
      break;
    case "branch":
      reason = `This shows because ${code2}${on} was ${o.was ? "true" : "false"}. Change what goes into that check instead.`;
      break;
    case "fixed":
      reason = /^(true|false)$/.test(w.text) ? `${is} the word ${code2}${on}. Backwrite changes numbers and text, not true or false.` : `${is} ${code2}${on}, which is always the same.`;
      break;
    case "date":
      reason = o.moved ? `This date starts as the current date and time, ${code2}${on}, and the code then changes it. Backwrite can't work backwards through that.` : o.now ? `This comes from the current date and time, ${code2}${on}, not from a number in your code.` : direct ? `This is a whole date, ${code2}${on}. Backwrite can change it once it is shown as text, such as with toDateString().` : `This comes from a date, ${code2}${on}, and Backwrite can't find what in your code set it.`;
      break;
    case "random":
      reason = `This comes from a random number, ${code2}${on}, so it is not written in your code.`;
      break;
    case "name":
      reason = `This is a name inside an object, read by ${code2}${on}. Backwrite can't tell where that name was written.`;
      break;
    case "outside":
      reason = `This comes from ${code2}${on}, which gets it from outside your code.`;
      break;
    case "lost":
      reason = o.via ? `This comes out of ${code2}${on}, which is a ${o.via === "set" ? "Set" : "Map"}. Backwrite can't work backwards through ${o.via === "set" ? "a Set" : "the keys of a Map"}.` : `This comes out of ${code2}${on}. Backwrite can't work backwards through that.`;
      break;
  }
  return { kind: o.kind, reason, where: w };
}
function why(source2, node, value, { lits, locked, goal, only, dates, raw, fake }) {
  const fn = typeof raw === "function" && written(raw);
  if (fn && source2.slice(fn.start, fn.end) === fn.home.source.slice(fn.start, fn.end)) return sayOrigin(source2, { kind: "code", at: fn, own: true });
  if (!(node instanceof N)) return raw instanceof Date && dates.has(raw) ? sayOrigin(source2, dates.get(raw), true) : null;
  const now2 = clocked(node) && find(node, (x) => x.o?.now)[0];
  if (now2) return sayOrigin(source2, { ...now2.o, moved: now2.moved });
  const day = value !== void 0 && !goal && dateWhy(node, typeof node.v === "number" ? typeof value === "number" ? value : human(value) : String(value));
  if (day) {
    const w = place(source2, day.at);
    return { kind: "date", reason: `This comes from a date, ${snippet(w.text)} (line ${w.line}). ${day.reason}`, where: w, ...day.reads !== void 0 && { reads: day.reads } };
  }
  const clock = value === void 0 || goal ? [] : touched(node, String(value)).map((p) => find(p, (x) => x.o?.now)[0] || !(typeof p.v === "string" && (!/\p{L}/u.test(p.v) || String(value).includes(p.v))) && null).filter((x) => x !== false);
  if (clock.length && clock.every(Boolean)) return sayOrigin(source2, { ...clock[0].o, moved: clock[0].moved });
  let parts = [node], wanted2 = [value];
  if (typeof node.v === "string" && value !== void 0 && !goal) {
    const text = String(value), d = diff(node.v, text), all3 = flat(node);
    let at2 = 0;
    parts = [];
    wanted2 = [];
    for (const p of all3) {
      const a = at2, b = at2 += p.v.length;
      if (a <= d.s && b >= d.e) {
        parts.push(p);
        wanted2.push(text.slice(a, text.length - (node.v.length - b)));
      }
    }
    at2 = 0;
    const hit = parts.length ? [] : all3.filter((p) => {
      const a = at2, b = at2 += p.v.length;
      return b > d.s && a < d.e;
    });
    if (mixed(hit)) return { kind: "several", reason: "Every part of this is worked out from many of the same values at once, as in a checksum, so one part can't change on its own." };
    const from2 = picked(hit, lits);
    if (from2) return { kind: "several", reason: `These letters are picked out of ${nameLit(source2, from2)} one at a time, at places that the code works out. Backwrite can't tell what would pick other ones.` };
    if (!parts.length && all3.length > 1) return { kind: "several", reason: `That changes more than one part of this at once${both(source2, all3, d, lits)}. Try changing one part at a time.` };
  } else if (typeof node.v === "string" && !goal) parts = flat(node);
  const key = value !== void 0 && !goal && jsonName(source2, node, String(value));
  if (key) return key;
  for (const p of parts) {
    if (allLits(p).size) {
      const r = value !== void 0 && !goal && leftOver(p) || fake && sayMissing(source2, p, lits);
      if (r) return r;
      continue;
    }
    const o = find(p, (x) => x.t === "origin")[0];
    if (o) {
      const top = p.t === "fmt" ? p.num : p;
      const r = sayOrigin(source2, o.o, top === o);
      if (r) return r;
    }
  }
  if (value === void 0 && !goal) return null;
  for (const [i2, p] of parts.entries()) {
    if (goal || !(typeof p.v === "number" || p.t === "fmt") || typeof wanted2[i2] === "number" || !Number.isNaN(human(wanted2[i2])) || p.t === "fmt" && readBack(p.f, String(wanted2[i2]))) continue;
    const from2 = [...allLits(p)].map((i3) => lits[i3]);
    const one = from2.length === 1 ? from2[0] : null;
    return { kind: "number", reason: `This is a number${one ? `, from ${nameLit(source2, one)}` : ""}, ${/\d/.test(wanted2[i2]) ? `and Backwrite can't read \u201C${around3(wanted2[i2], p.v)}\u201D as ${typeof (p.num ?? p).v === "bigint" ? "a whole one" : "one"}` : "so it needs a number"}.`, ...one ? { where: place(source2, one) } : {} };
  }
  if (parts.length === 1 && value !== void 0 && !goal && typeof node.v === "string" && typeof wanted2[0] === "string") {
    const s = spelled(parts[0], wanted2[0]), at2 = s === null ? -1 : wholeAt(node, parts[0]);
    if (at2 >= 0) return { kind: "format", reason: `With that number the code writes \u201C${around3(s, wanted2[0])}\u201D here, so type that instead.`, reads: node.v.slice(0, at2) + s + node.v.slice(at2 + parts[0].v.length) };
  }
  const tight = !goal && tooBig(source2, parts, wanted2);
  if (tight) return tight;
  const goals = goal ? [goal] : parts.map((p, i2) => {
    const num2 = p.t === "fmt" ? p.num : typeof p.v === "number" ? p : null;
    if (!num2 || typeof num2.v === "bigint") return null;
    const r = p.t === "fmt" && readBack(p.f, String(wanted2[i2])), t = r ? r.v : typeof wanted2[i2] === "number" ? wanted2[i2] : typedNumber(wanted2[i2]);
    if (p.t === "fmt") return r ? { num: num2, target: t, accept: (x) => p.f(x) === r.shown } : null;
    return { num: num2, target: t, accept: (x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)) };
  }).filter(Boolean);
  const shown3 = !goals.length && parts.findIndex((p) => p.t === "fmt" && typeof p.num.v !== "bigint");
  if (shown3 !== false && shown3 >= 0 && /^\D*[\d.]+(?:\s*[,;]\s*|\s+)\d/.test(wanted2[shown3]) && String(wanted2[shown3]).startsWith(parts[shown3].v)) return { kind: "format", reason: `\u201C${wanted2[shown3]}\u201D is more than one number. Backwrite can change the \u201C${parts[shown3].v}\u201D that is here, but not put another one beside it.` };
  if (shown3 !== false && shown3 >= 0) return { kind: "format", reason: `This is a number that the code shows as \u201C${parts[shown3].v}\u201D. Shown that way, Backwrite found no number that reads \u201C${wanted2[shown3]}\u201D.` };
  const limit = inTheWay(source2, goals, { lits, locked, only });
  if (limit || goal) return limit;
  for (const p of parts) {
    const r = allLits(p).size && sayMissing(source2, p, lits, true);
    if (r) return { ...r, unsure: true };
  }
  return null;
}
function wholeAt(node, part) {
  let at2 = 0;
  for (const p of flat(node)) {
    if (p === part) return at2;
    at2 += p.v.length;
  }
  return -1;
}
function jsonName(source2, node, text) {
  if (typeof node.v !== "string") return null;
  const d = diff(node.v, text);
  let at2 = 0;
  for (const p of flat(node)) {
    const from2 = at2;
    at2 += p.v.length;
    if (!p.json) continue;
    for (const m of p.v.matchAll(/"((?:[^"\\]|\\.)*)"\s*:/g)) {
      const s = from2 + m.index + 1;
      if (d.s >= s && d.e <= s + m[1].length) {
        const w = place(source2, p.json);
        return { kind: "name", where: w, reason: `This is the name of a property, written here by ${snippet(w.text)} (line ${w.line}). Backwrite changes values in such text, not names.` };
      }
    }
  }
  return null;
}
function leftOver(p) {
  const n = p.t === "fmt" ? p.num : p;
  if (typeof n.v !== "number" || !n.v || Math.abs(n.v) > 1e-12) return null;
  return rest(n) ? { kind: "none", sure: true, reason: "This is as good as 0. Its digits are only what rounding left over." } : null;
}
function tooBig(source2, parts, wanted2) {
  for (const [i2, p] of parts.entries()) {
    const n = p.t === "fmt" && p.plain ? p.num : p;
    if (!n.fits) continue;
    const to = typeof n.v === "bigint" ? typedBig(wanted2[i2]) : typeof wanted2[i2] === "number" ? wanted2[i2] : typedNumber(wanted2[i2]), [lo, hi] = n.fits;
    if (to !== null && (to < lo || to > hi)) return { kind: "limit", sure: true, reason: `This is kept as ${/^[IU8]/.test(n.kind) && !/^Uint/.test(n.kind) ? "an" : "a"} ${n.kind}, which only holds whole numbers from ${lo} to ${hi}.` };
  }
  return null;
}
function both(source2, all3, d, lits) {
  let at2 = 0;
  const hit = all3.filter((p) => {
    const a2 = at2, b2 = at2 += p.v.length;
    return b2 > d.s && a2 < d.e;
  }).filter((p) => allLits(p).size);
  const inner = (l) => !l.label || l.grows || l.works || l.tally || l.exponent || l.soft || l.never;
  const [a, b] = [hit[0], hit[hit.length - 1]].map((p) => {
    const ids = p ? [...allLits(p)] : [];
    return ids.length === 1 && !inner(lits[ids[0]]) ? lits[ids[0]] : null;
  });
  return a && b && a !== b ? `: ${nameLit(source2, a)} and ${nameLit(source2, b)}` : "";
}
function mark(x, top) {
  const t = (x.tally ? x : x.args.find((a) => a.tally)).tally, direct = x === top || top.args?.includes(x) && tallied(top, true);
  return { kind: "count", at: t, direct, first: t.first, plus: t.sort === "plus", ...t.is !== void 0 ? { when: t.is } : { steps: t.sort !== "given" } };
}
var LOST2 = ["lost", "outside", "random", "date", "name", "count", "comparison"];
function sayMissing(source2, p, lits, unsure) {
  const rank2 = (o2) => LOST2.indexOf(o2.kind) + (o2.first ? 0.5 : o2.plus ? 0.7 : 0), top = p.t === "fmt" ? p.num : p;
  const from2 = find(p, (x) => x.t === "origin" && LOST2.includes(x.o.kind) || x.steps || tallied(x, true)).map((x) => x.steps ? { kind: "count", steps: true, at: x.steps, direct: x === top } : x.o || mark(x, top));
  const o = from2.sort((a, b) => rank2(a) - rank2(b))[0], r = o && sayOrigin(source2, o, o.direct);
  if (r && o.kind === "count" && !o.direct && leaves(p).some((l) => l.t !== "lit" || l.v !== 0 && !l.tally && !/^(loop|seed|formula)$/.test(lits[l.id].role) && !(lits[l.id].begins && Math.abs(Number(l.v)) <= 1 && !/^(data|setting|arg)$/.test(lits[l.id].role)))) r.reason = r.reason.replace(/\.( It changes when .*| That number is not .*)?$/, "") + ", and from numbers in your code as well. Backwrite can't tell which one you would change.";
  if (r && /^This comes/.test(r.reason)) r.reason = r.reason.replace("This", "Part of this") + (unsure ? "" : " Changing the numbers around it would only fake the answer.");
  return r;
}
function inTheWay(source2, goals, { lits, locked, only }) {
  const until2 = Date.now() + 400;
  const can = (g) => leaves(g.num).some((l) => Date.now() < until2 && (only === void 0 || l.id === only) && !(l.t === "lit" && locked?.(lits[l.id])) && solveLeaf(g.num, l, g.target, g.accept) !== null);
  for (const g of goals) for (const m of find(g.num, (x) => x.t === "op" && x.at && (x.op === "max" || x.op === "min")).slice(0, 40)) {
    const w = place(source2, m.at), code2 = `${snippet(w.text)} (line ${w.line})`, args = m.args;
    let free = false;
    m.t = "k";
    m.args = void 0;
    try {
      free = can(g);
    } finally {
      m.t = "op";
      m.args = args;
    }
    if (free) return { kind: "limit", where: w, reason: `This depends on ${code2}, which moves along with it, and Backwrite found no single number that gets it there.` };
    const order = args.length < 2 ? [] : args.map((_, i2) => i2).sort((a, b) => (args[b].v === m.v) - (args[a].v === m.v));
    for (const i2 of order) {
      if (Date.now() > until2) break;
      m.args = [args[i2]];
      try {
        free = can(g);
      } finally {
        m.args = args;
      }
      if (!free) continue;
      const cap = OPS[m.op](...args.filter((_, j) => j !== i2).map((a) => a.v));
      return { kind: "limit", where: w, reason: `${code2} stops this from getting there: it never goes ${m.op === "min" ? "above" : "below"} ${Number(cap.toPrecision(6))}.` };
    }
  }
  return null;
}
function flipped(source2, change2, before2, after, again2, works2, key, asked) {
  const cands = [];
  for (const [k, c] of before2.choices) {
    const b = after.choices.get(k)?.seq || [], i2 = c.seq.findIndex((x, i3) => i3 < b.length && x !== b[i3]);
    if (i2 >= 0) cands.push({ k, at: c.at, was: c.seq[i2], seq: c.seq });
  }
  cands.sort((a, b) => a.at.end - a.at.start - (b.at.end - b.at.start));
  for (const c of cands.slice(0, 6)) {
    if (!works2(again2(/* @__PURE__ */ new Map([[c.k, c.seq]])))) continue;
    const w = place(source2, c.at);
    const now2 = key === void 0 ? void 0 : after.error ? "and the program stops" : after.find(key) ? `and this reads \u201C${around3(u(after.find(key).value), asked)}\u201D` : "and this is no longer shown";
    const to = !now2 ? "" : ` to ${change2.kind === "number" ? change2.text : `\u201C${around3(change2.to, change2.from)}\u201D`}`;
    return { kind: "branch", where: w, reason: `Changing ${nameLit(source2, change2.lit)}${to} turns ${snippet(w.text)} (line ${w.line}) ${c.was ? "false" : "true"}. Then different code runs, ${now2 ?? "so it would end up somewhere else"}.` };
  }
  return null;
}
function lockedReason(source2, found) {
  const list2 = [...new Map(found.map((l) => [l.id, l])).values()].sort((a, b) => a.start - b.start);
  return { kind: "locked", where: place(source2, list2[0]), reason: `Everything that could change this is locked: ${and(list2.slice(0, 3).map((l) => nameLit(source2, l)))}${list2.length > 3 ? ` and ${list2.length - 3} more` : ""}.` };
}

// src/also.js
var site = (key) => key.slice(0, key.lastIndexOf(":") + 1) || key;
var group = (keys) => {
  const m = /* @__PURE__ */ new Map();
  for (const k of keys) {
    const s = site(k);
    if (!m.has(s)) m.set(s, []);
    m.get(s).push(k);
  }
  return m;
};
function align(a, b, before2, after) {
  const eq = (i3, j2) => before2.get(a[i3]) === after.get(b[j2]), out = [], n = a.length, m = b.length;
  const side = (i3, i22, j2, j22) => {
    for (; i3 < i22 || j2 < j22; i3++, j2++) out.push([i3 < i22 ? a[i3] : void 0, j2 < j22 ? b[j2] : void 0]);
  };
  let s = 0, e = 0;
  while (s < n && s < m && eq(s, s)) s++;
  while (e < n - s && e < m - s && eq(n - 1 - e, m - 1 - e)) e++;
  side(0, s, 0, s);
  const N2 = n - e, M2 = m - e;
  let i2 = s, j = s;
  if ((N2 - s) * (M2 - s) <= 25e4) {
    const w = M2 - s + 1, best = new Uint32Array((N2 - s + 1) * w), at2 = (i3, j2) => (i3 - s) * w + j2 - s;
    for (let x2 = N2 - 1; x2 >= s; x2--) for (let y2 = M2 - 1; y2 >= s; y2--) best[at2(x2, y2)] = eq(x2, y2) ? best[at2(x2 + 1, y2 + 1)] + 1 : Math.max(best[at2(x2 + 1, y2)], best[at2(x2, y2 + 1)]);
    let x = s, y = s;
    while (x < N2 && y < M2) if (eq(x, y)) {
      side(i2, x, j, y);
      out.push([a[x], b[y]]);
      i2 = ++x;
      j = ++y;
    } else if (best[at2(x + 1, y)] >= best[at2(x, y + 1)]) x++;
    else y++;
  }
  side(i2, N2, j, M2);
  for (let k = e; k > 0; k--) out.push([a[n - k], b[m - k]]);
  return out;
}
function compare(before2, after, was, now2 = was) {
  const also = [], A = group(before2.keys()), B = group(after.keys()), gone = [], came = [];
  const add = (k, l) => {
    if (k === was && l === now2) return;
    const from2 = k === void 0 ? void 0 : before2.get(k), to = l === void 0 ? void 0 : after.get(l);
    if (from2 === to) return;
    also.push({ key: l ?? k, from: from2, to });
    if (l === void 0) gone.push(k);
    else if (k === void 0) came.push(l);
  };
  for (const s of /* @__PURE__ */ new Set([...A.keys(), ...B.keys()])) {
    const a = A.get(s) || [], b = B.get(s) || [];
    if (a.length === b.length && a.every((k) => after.has(k))) {
      for (const k of a) if (k !== now2) add(k, k);
      continue;
    }
    const on = (l, m, own4) => l.filter((k) => k === own4 || m.there.has(k)), x = on(a, before2, was), y = on(b, after, now2), i2 = x.indexOf(was), j = y.indexOf(now2);
    const parts = i2 >= 0 && j >= 0 ? [[x.slice(0, i2), y.slice(0, j)], [x.slice(i2 + 1), y.slice(j + 1)]] : [[x, y]];
    for (const [p, q] of parts) for (const [k, l] of align(p, q, before2, after)) add(k, l);
  }
  return { also, note: [words2(gone, before2, after, now2, "no longer shown"), words2(came, after, before2, was, "now shown as well")].filter(Boolean).join(" ") };
}
var short2 = (s) => {
  s = s.trim().replace(/\s*\n\s*/g, " \u23CE ");
  return s.length > 40 ? s.slice(0, 39) + "\u2026" : s;
};
function words2(keys, mine, other, own4, what) {
  const still = new Set([...other.there.keys()].filter((k) => k !== own4).map((k) => other.get(k))), edited = other.get(own4);
  const names4 = keys.filter((k) => /^(text|log|return)$/.test(mine.there.get(k)) && (mine.get(k).trim() || mine.there.get(k) === "log")).map((k) => {
    const t = mine.get(k);
    return !t.trim() ? "an empty line" : (still.has(t) || t === edited ? "one " : "") + `\u201C${short2(t)}\u201D`;
  });
  if (!names4.length) return "";
  const list2 = names4.length > 3 ? [...names4.slice(0, 2), `${names4.length - 2} other outputs`] : names4;
  const said = (list2.length > 1 ? list2.slice(0, -1).join(", ") + " and " : "") + list2[list2.length - 1];
  return said[0].toUpperCase() + said.slice(1) + (names4.length > 1 ? " are " : " is ") + what + ".";
}

// src/core.js
var same = (a, b) => Object.is(a, b) || a === b;
var show = (v) => typeof v === "string" ? v : typeof v === "function" ? posing(() => String(v)) : typeof v === "object" && v !== null ? safeJson(v) : String(v);
var safeJson = (v) => {
  const seen = /* @__PURE__ */ new Set();
  const go = (x) => {
    if (typeof x === "string") return JSON.stringify(x);
    if (typeof x === "function") return "function";
    if (typeof x !== "object" || x === null) return typeof x === "bigint" ? x + "n" : Object.is(x, -0) ? "-0" : String(x);
    if (x.nodeType) return "<" + x.nodeName + ">";
    if (seen.has(x)) return "(circular)";
    seen.add(x);
    const list2 = (l, a, b) => a + l.map(go).join(",") + b;
    try {
      if (Array.isArray(x)) return list2(x, "[", "]");
      if (x instanceof Map) return "Map" + list2([...x], "[", "]");
      if (x instanceof Set) return "Set" + list2([...x], "[", "]");
      if (x instanceof Date || x instanceof RegExp || x instanceof Error) return String(x);
      return "{" + Object.keys(x).map((k) => k + ":" + go(deep(x[k]))).join(",") + "}";
    } finally {
      seen.delete(x);
    }
  };
  try {
    return go(v);
  } catch {
    return "(unreadable)";
  }
};
function extra(text, shown3) {
  const marks = (s) => plainSigns(s).replace(/(\d)e[-+]?\d+/gi, "$1").replace(/[\d\s.,_+()]/g, ""), left2 = [...marks(shown3)];
  return [...marks(text)].some((c) => {
    const i2 = left2.indexOf(c);
    if (i2 >= 0) left2.splice(i2, 1);
    return i2 < 0;
  });
}
function writeNumber(x, lit) {
  if (isBig(x)) {
    const s2 = writeBig(x, lit.raw);
    return x < 0n && lit.tight ? `(${s2})` : s2;
  }
  let s = String(x);
  if (/e/.test(s) && !/e/i.test(lit.raw)) s = x.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20, maximumSignificantDigits: 17 }).replace(/^(-?)0?\./, "$10.");
  if (Number(s) !== x) s = String(x);
  if (/^-?0x/i.test(lit.raw) && Number.isInteger(x)) s = (x < 0 ? "-" : "") + "0x" + Math.abs(x).toString(16);
  else if (lit.raw.includes("_")) s = s.replace(/^(-?\d+)/, (m) => m.replace(/\B(?=(\d{3})+$)/g, "_"));
  return x < 0 && lit.tight ? `(${s})` : s;
}
function writeText(text, lit) {
  if (lit.kind === "tpl") return text.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  const q = lit.raw[0];
  return q + text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replaceAll(q, "\\" + q) + q;
}
var splice = (src, e) => e.more?.length ? [e, ...e.more].sort((a, b) => b.start - a.start).reduce((s, x) => s.slice(0, x.start) + x.text + s.slice(x.end), src) : src.slice(0, e.start) + e.text + src.slice(e.end);
var textFor = (text, lit) => lit.kind === "key" ? writeName(text, lit, (t) => writeText(t, { ...lit, raw: /^["']/.test(lit.raw) ? lit.raw : '"' })) : lit.kind !== "tpl" && lit.raw.slice(1, -1) === lit.value && !/[\\\n\r"'`]/.test(text) ? lit.raw[0] + text + lit.raw[0] : writeText(text, lit);
function spread2(e, key, text, first, lits) {
  const all3 = together(key, text, first, lits);
  if (!all3) return null;
  const made2 = [...all3].map(([id2, to]) => {
    const lit = lits[id2];
    return { lit, start: lit.start, end: lit.end, from: lit.value, to, before: lit.raw, text: typeof to === "number" ? writeNumber(to, lit) : textFor(to, lit) };
  });
  if (made2.some((m) => m.text === null)) return null;
  const own4 = made2.find((m) => m.lit === e.lit);
  return { ...e, text: own4.text, to: e.kind === "text" ? own4.to : e.to, more: made2.filter((m) => m !== own4), name: { key, from: String(key.v), to: text } };
}
function editFor(leaf, x, lits) {
  if (leaf.t === "lit") {
    const lit2 = lits[leaf.id];
    return { lit: lit2, start: lit2.start, end: lit2.end, text: writeNumber(x, lit2), from: leaf.v, to: x, kind: "number" };
  }
  const was = leaf.str.v.match(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i)?.[0] ?? "";
  const write = (date) => {
    const s = respell2(leaf.str.v, x, leaf.f, (date || /^0\d+$/.test(was)) && Number.isInteger(x) && x >= 0 ? String(x).padStart(was.length, "0") : String(x));
    return s === null ? null : textGoals(leaf.str, s)[0];
  };
  let goal = write();
  if (!goal || !goal.lit) return null;
  if (/^\d{4}-\d\d\b/.test(lits[goal.lit.id].value)) goal = write(true);
  if (!goal?.lit) return null;
  const lit = lits[goal.lit.id], e = { lit, start: lit.start, end: lit.end, text: writeText(goal.text, lit), from: leaf.v, to: x, kind: "number", inText: true };
  return goal.key ? spread2(e, goal.key, goal.name, { id: lit.id, at: goal.at, to: goal.text }, lits) : e;
}
function execute(source2, code2, names4, values, rt) {
  const f = new Function(...rt ? [rt.as] : [], ...names4, "return (function () {" + code2 + "\n}).call(this)");
  return f.call(void 0, ...rt ? [rt] : [], ...values);
}
var failure = (e) => {
  e = u(e);
  return e !== null && typeof e === "object" && "message" in e ? e : Object.assign(new Error("Uncaught " + show(e)), { thrown: e });
};
var plainRun = (...a) => apart(() => plainly2(...a));
function plainly2(source2, opts, clock) {
  const env = opts.plainGlobals ? opts.plainGlobals() : { ...opts.globals || {} };
  const logs = [];
  let seed = 49734321;
  const start = opts.now ?? 17672256e5, now2 = () => start + Math.floor(clock?.now() ?? 0);
  const math = Object.create(Math, { random: { value: standFor(() => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  }, Math.random) } });
  for (const k of Object.getOwnPropertyNames(Math)) if (k !== "random") Object.defineProperty(math, k, { value: Math[k] });
  const D2 = new Proxy(Date, { construct: (T, a, C) => Reflect.construct(T, a.length ? a : [now2()], C), get: (T, k) => k === "now" ? now2 : Reflect.get(T, k) });
  standFor(now2, Date.now);
  standFor(D2, Date);
  const con = new Proxy(console, { get: (c, k) => ["log", "info", "warn", "error", "debug"].includes(k) ? standFor((...a) => {
    logs.push(...a.map(show));
  }, c[k]) : c[k] });
  const quiet = (f) => typeof f === "function" ? standFor(() => 0, f) : () => 0;
  const all3 = { console: con, Math: math, Date: D2, setTimeout: quiet(globalThis.setTimeout), setInterval: quiet(globalThis.setInterval), requestAnimationFrame: quiet(globalThis.requestAnimationFrame), ...env };
  if (clock) {
    for (const k of Object.keys(clock)) if (typeof clock.G[k] !== "undefined" && (env[k] === void 0 || env[k] === clock.G[k]) && k !== "G") all3[k] = clock[k];
  }
  delete all3.__html;
  let value, error = null;
  const G = opts.window, ready = [], listen = (type, f) => {
    if (/^(DOMContentLoaded|load|pageshow)$/.test(type)) ready.push([type, f]);
  };
  const own4 = G && Object.getOwnPropertyDescriptor(G, "addEventListener"), onload = G?.onload;
  if (G) {
    G.addEventListener = listen;
    G.onload = null;
    if (env.document) env.document.addEventListener = listen;
  }
  try {
    value = execute(source2, source2.replace(/^#!/, "//"), Object.keys(all3), Object.values(all3));
    if (G) {
      if (typeof G.onload === "function") ready.push(["onload", G.onload]);
      ready.sort((a, b) => (a[0] !== "DOMContentLoaded") - (b[0] !== "DOMContentLoaded"));
      for (const [type, f] of ready) {
        const e = new G.Event(type === "onload" ? "load" : type);
        if (typeof f === "function") f.call(G, e);
        else f?.handleEvent?.(e);
      }
    }
  } catch (e) {
    error = failure(e);
  } finally {
    if (G) {
      if (own4) Object.defineProperty(G, "addEventListener", own4);
      else delete G.addEventListener;
      G.onload = onload;
    }
  }
  return { value: show(value), logs, error: error && String(error.message), html: env.__html?.(), page: () => env.__html?.() };
}
var Program = class _Program {
  constructor(source2, opts, clock, most2) {
    this.source = source2;
    this.opts = opts;
    this.clock = clock;
    this.error = null;
    this.logs = [];
    const x = opts.explain, c = compile(source2, !!x, x ? null : opts.page?.() ?? null);
    this.lits = c.lits;
    this.code = c.code;
    this.ast = c.ast;
    opts.reset?.(source2);
    const env = x ? x.globals(c.ast) : opts.globals || {};
    const r = createRuntime(c.lits, { carries: x && ((n) => n instanceof N && !onlyLabels(n)), source: source2, home: c.home, sites: c.sites, name: c.name, temps: c.temps, clock, maxLoops: most2?.loops ?? opts.maxLoops, maxCalls: most2?.calls, now: opts.now, window: opts.window, onLog: (k, a) => {
      if (r.phase.done) r.phase.late = true;
      this.logs.push(...a.map(show));
      if (opts.console) (opts.console[k] || opts.console.log)(...a);
    } });
    this.outputs = r.outputs;
    this.blind = r.blind;
    this.phase = r.phase;
    this.dispose = r.dispose;
    if (x) Object.assign(this, addLabels(r, { sites: c.sites, marks: c.marks, force: x.force }));
    r.page(env.document);
    const G = opts.window, onload = G?.onload, began = Date.now();
    try {
      if (G) G.onload = null;
      const v = execute(source2, c.code, Object.keys(env), Object.values(env), r.rt);
      r.start(G?.onload);
      this.traced = v;
      this.value = deep(v);
      this.#returned(v, "return", r.record);
    } catch (e) {
      this.error = failure(e);
    } finally {
      if (G) G.onload = onload;
    }
    this.took = Date.now() - began;
    if (r.phase.stopped) this.error = r.phase.stopped;
    this.syncHtml = opts.html?.();
    opts.ran?.();
    r.phase.done = true;
  }
  /** Does anything happen, or could anything happen, after the first run? */
  get late() {
    return this.phase.late || this.phase.timers || (this.waits ??= waits(this.source, this.ast));
  }
  #returned(v, path, record, depth2 = 0) {
    if (v instanceof N) {
      this.outputs.set(path, { key: path, kind: "return", node: v, get value() {
        return v.v;
      } });
      return;
    }
    if (depth2 < 6 && v && typeof v === "object" && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype)) for (const k of Object.keys(v)) this.#returned(v[k], path + "." + k, record, depth2 + 1);
  }
  /** Outputs of console.log, in order. */
  get logged() {
    return [...this.outputs.values()].filter((o) => o.kind === "log");
  }
  /** Compare with the untouched program. Returns null when they agree. */
  mismatch(plain2) {
    if (this.opts.verify === false || this.opts.skipCheck?.(this.source)) return null;
    const p = plain2 || plainRun(this.source, this.opts);
    const err = this.error && String(this.error.message);
    if (!!p.error !== !!err) return p.error ? "the plain program failed: " + p.error : "only the traced program failed: " + err;
    if (p.error) return null;
    if (p.value !== show(this.value)) return `it returns ${p.value.slice(0, 60)}`;
    if (p.logs.length !== this.syncLogs.length || p.logs.some((x, i2) => x !== this.syncLogs[i2])) return "its printed output differs";
    if (p.html !== void 0 && p.html !== this.syncHtml) return "its page differs";
    return null;
  }
  find(target) {
    if (typeof target === "string") return this.outputs.get(target) || this.blind.get(target);
    if (typeof target === "number") return this.logged[target];
    return target && this.find(target.key);
  }
  /** Pages draw themselves again after every click, and then each text is a new output. Here it is as it was drawn the first
   *  time: written by the same code, made from the same places in the source, and reading the same. Or, for a text that is
   *  simply one number or text of the source, wherever that was shown. */
  #again(old, was = show(old.value)) {
    const from2 = (o) => o.node ? [...allLits(o.node)].sort().join() : "", lits = from2(old);
    const all3 = [...this.outputs.values(), ...this.blind.values()].filter((o) => o.kind === old.kind && o.name === old.name && show(o.value) === was && from2(o) === lits);
    const bare2 = (n) => {
      const p = n instanceof N ? flat(str(n)) : [];
      return p.length === 1 && (p[0].t === "lit" || p[0].t === "fmt" && p[0].plain && p[0].num.t === "lit");
    };
    return all3.find((o) => o.site === old.site) || (old.kind === "text" && bare2(old.node) ? all3.find((o) => bare2(o.node)) : void 0);
  }
  /** How many outputs really move if this number changes. */
  #reach(c) {
    const id2 = c.lit.id, outs = [...this.outputs.values()].filter((o) => o.node);
    if (c.leaf && (c.leaf.t === "lit" || c.leaf.data) && outs.length <= 400) return outs.filter((o) => moves(o.node, c.leaf, c.to)).length;
    if (!this.reach) {
      this.reach = /* @__PURE__ */ new Map();
      for (const o of this.outputs.values()) if (o.node) for (const i2 of allLits(o.node)) this.reach.set(i2, (this.reach.get(i2) || 0) + 1);
    }
    return this.reach.get(id2) || 1;
  }
  /** Every way this output could become `value`, best first. */
  options(target, value) {
    const out = this.find(target);
    if (!out || !out.node) return { goals: [], list: [], out };
    const n = out.node;
    let goals;
    if (n.d >= LOST && typeof n.v === "number") return { goals: [], list: [], out, reason: MUCH, kind: "much" };
    const clock = this.opts.now ?? 17672256e5;
    if (typeof n.v === "number") {
      const t = typeof value === "number" ? value : typedNumber(value);
      if (typeof value === "string" && value.trim() && Number(value) === n.v) return { goals: [], list: [], out, reason: `\u201C${value.trim()}\u201D is the same number as ${n.v}, so there is nothing to change.`, kind: "number" };
      if (Number.isNaN(t) || typeof value !== "number" && (extra(value, n.v) || !Number.isFinite(n.v) && /\d/.test(value) && /[a-z]/i.test(value))) return { goals: [], list: [], out, reason: unread(String(value)), kind: "number" };
      goals = dateGoals(n, t, clock) || [{ num: n, target: t, accept: (x) => x === t }, { num: n, target: t, accept: (x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)), loose: true }];
    } else if (isBig(n.v)) {
      const t = typedBig(value);
      if (t === null) return { goals: [], list: [], out, reason: unread(String(value), true), kind: "number" };
      goals = [{ num: n, target: t, accept: (x) => x === t }];
    } else goals = dateGoals(n, String(value), clock) || textGoals(n, String(value), together2);
    if (goals.some((g) => g.num?.d >= LOST)) {
      goals = goals.filter((g) => !(g.num?.d >= LOST));
      if (!goals.length) return { goals, out, list: [], reason: MUCH, kind: "much" };
    }
    const found = this.solve([...goals, ...measured(goals.filter((g) => g.num && g.accept && !g.test && !clocked(g.num, clock)))], n);
    if (found.clocked) return { goals, out, list: [], reason: "This is measured from the current date and time, not only from numbers in your code.", kind: "date" };
    const starts = found.counted && !found.list.length ? found.loops.filter((c) => c.leaf?.t === "lit" && c.goal === c.leaf && !c.inText) : [];
    if (starts.length) {
      for (const c of starts) {
        c.works = true;
        c.no = this.#silly("loop", c, { name: c.lit.label });
      }
      return { goals, out, ...found, list: starts };
    }
    if (found.counted) return { goals, out, list: [], reason: goals.every((g) => g.num && touched(n, String(value)).some((p) => p === g.num || root2(p).num === g.num)) ? "This number comes from a counting loop. The only change Backwrite found for it is to where the loop starts, and that would change everything the loop does." : "The only change Backwrite found for this is to where a loop starts or stops, and that would change everything the loop does.", kind: "formula" };
    const real2 = found.list.filter((c) => !fakes(c, c.goal));
    const start = !real2.length && found.list.find((c) => c.lit.nil && c.from === 0 && !empty2(n, c.leaf, true, kids));
    if (start) {
      const where = place(this.source, start.lit);
      return { goals, out, list: [], where, reason: `This comes from an empty list, so there is nothing to change yet. The ${start.lit.raw} on line ${where.line} is only what \`reduce\` starts from, and changing it would throw off every later answer.`, kind: "formula" };
    }
    if (found.list.length && !real2.length && unwritten(n) && !unwritten(n, false, true)) return { goals, out, list: [], reason: "This is worked out from the numbers that letters have, and no one letter in your code makes it say that.", kind: "none" };
    if (found.list.length && !real2.length && !found.list.some((c) => unwritten(c.goal || n))) return { goals, out, list: [], reason: "Backwrite found no single number that goes into this and makes it say that. All it found is the 0 that the adding begins from, and changing that would only fake the answer.", kind: "none" };
    if (found.list.length && !real2.length)
      return { goals, out, list: [], reason: "This is worked out from a count or another value that is not written in your code. The numbers left to change would only fake the answer.", kind: "formula" };
    const no = real2.map((c) => never(c, n)), fair = real2.filter((c, i2) => !no[i2]);
    if (real2.length && !fair.length) {
      const why2 = this.#silly(no[0], real2[0]);
      return { goals, out, list: [], ...why2, reason: real2.length > 1 ? several(why2.reason) : why2.reason };
    }
    if (!found.lockedOut) for (const c of fair) {
      const same2 = caption(this.ast, this.lits, c, n, this.opts.locked || (() => false)), soft = !same2 && onlyPicked(c, n);
      c.works = !!(same2 || soft);
      if (same2) {
        const where = place(this.source, same2);
        c.no = { kind: "caption", where, reason: `This is only a caption. The program uses ${snippet(where.text)} on line ${where.line}, and that would stay as it is.` };
      } else if (soft) c.no = this.#silly(soft.why, c, soft);
    }
    return { goals, out, ...found, list: [...fair.filter((c) => !c.works), ...fair.filter((c) => c.works)] };
  }
  #silly(why2, c, more) {
    return { kind: "formula", reason: says[why2](nameLit(this.source, /^(power|other|floor|counter|fold|bottom|memo|split|whole|start|spot|loop)$/.test(why2) ? { ...c.lit, label: "" } : c.lit), more, ([a, b]) => snippet(this.source.slice(a, b))), where: place(this.source, c.lit), silly: true, .../^(whole|list)$/.test(why2) && { sure: true } };
  }
  /** Rank every literal change that meets one of these goals. */
  solve(goals, root3) {
    const list2 = [], seen = /* @__PURE__ */ new Set(), today = goals.filter((g) => clocked(g.num || g.lit, this.opts.now ?? 17672256e5));
    if (today.length) goals = goals.filter((g) => !today.includes(g));
    for (const g of goals) {
      if (g.lit) {
        const lit = this.lits[g.lit.id];
        let c = { lit, start: lit.start, end: lit.end, text: g.key ? "" : textFor(g.text, lit), from: lit.value, to: g.text, kind: "text", guess: g.guess, ...g.date && { date: true, node: g.lit, cost: g.cost || 0 } };
        if (g.key) c = spread2(c, g.key, g.name, { id: lit.id, at: g.at, to: g.text }, this.lits);
        if (c) list2.push(c);
        continue;
      }
      if (g.leaf) {
        const e = editFor(g.leaf, g.to, this.lits), c = e && { ...e, leaf: g.leaf, guess: g.guess, role: e.lit.role }, fed = c ? flat(root3).filter((p) => g.leaf.t === "lit" ? allLits(p).has(g.leaf.id) : leaves(p).includes(g.leaf)) : [];
        if (c) list2.push({ ...c, goal: fed.find((p) => fakes(c, p)) });
        continue;
      }
      for (const leaf of leaves(g.num)) {
        const id2 = leaf.t === "lit" ? leaf.id : leaf;
        if (seen.has(id2)) continue;
        const x = solveLeaf(g.num, leaf, g.target, g.accept);
        if (x === null || x === leaf.v || g.whole && Number.isInteger(leaf.v) && !Number.isInteger(x)) continue;
        let e = editFor(leaf, x, this.lits);
        const key = e && leaf.t === "lit" && (g.key || keysFrom(g.num, leaf)[0]);
        if (key) e = spread2(e, key, String(x), { id: leaf.id, to: x }, this.lits);
        if (e) {
          seen.add(id2);
          list2.push({ ...e, leaf, goal: g.num });
        }
      }
    }
    const locked = this.opts.locked || (() => false);
    const counted = list2.length > 0 && list2.every((c) => c.lit.role === "loop");
    const looped = [];
    for (let i2 = list2.length; i2--; ) if (list2[i2].lit.role === "loop") looped.unshift(...list2.splice(i2, 1));
    const held = (c) => [c, ...c.more || []].filter((e) => locked(e.lit)), free = list2.filter((c) => !held(c).length), loops = looped.filter((c) => !held(c).length);
    for (const c of [...free, ...loops]) Object.assign(c, { role: c.inText ? !c.leaf.data && /[<>{:=]/.test(c.lit.value) && c.lit.kind === "tpl" ? "formula" : "data" : c.lit.role, label: c.lit.label, reach: this.#reach(c), depth: c.leaf || c.node ? depth(root3, c.leaf || c.node) : 0, before: c.lit.raw });
    return { list: [...rank(free.filter((c) => c.kind === "number" || c.date)), ...free.filter((c) => c.kind === "text" && !c.date)], counted, loops, clocked: today.length > 0 && !list2.length, lockedOut: list2.length > free.length ? list2.flatMap(held).map((c) => c.lit) : null };
  }
  /** What was asked for, as it will be displayed. */
  #matches(out, value, was) {
    if (!out) return false;
    const v = out.value;
    if (typeof v === "number") {
      return v === (typeof value === "number" ? value : extra(value, v) ? NaN : typedNumber(value));
    }
    if (isBig(v)) return v === typedBig(value);
    if (v === String(value)) return true;
    if (extra(String(value), v)) return false;
    const left2 = out.node ? textGoals(out.node, String(value)) : [];
    return left2.length > 0 && left2.every((g) => g.num && g.fair !== false && g.accept(g.num.v)) || was !== void 0 && v !== was && zeros(out.node, v, String(value));
  }
  // ---- saying why not ----
  /** The same program run off to one side with labels on. Null when that isn't safe or doesn't work. */
  #labelled(source2 = this.source, force, clock, empty3) {
    const o = this.opts;
    if (o.verify === false || o.noExplain?.(source2)) return null;
    if (!force && !empty3 && source2 === this.source && this.explained !== void 0) return this.explained;
    const quiet = () => 0;
    const globals = (ast) => {
      const env = { ...!clock && { setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet }, ...o.plainGlobals ? o.plainGlobals(empty3) : {} };
      delete env.__html;
      if (!o.plainGlobals) for (const [k, v] of Object.entries(o.globals || {})) {
        const at2 = firstUse(ast, k);
        env[k] = at2 ? label(v, { kind: "outside", at: at2 }) : v;
      }
      return env;
    };
    let p = null;
    try {
      p = new _Program(source2, { ...o, explain: { force, globals }, page: void 0, reset: void 0, ran: void 0, html: void 0, console: void 0 }, clock, this.#most(source2));
      if (!clock) p.dispose();
      if (p.error instanceof TooLong) return null;
    } catch {
    }
    if (!force && !empty3 && source2 === this.source) this.explained = p;
    return p;
  }
  /** Why this output can't become `value` (or can't change at all, without one). Null when the cause isn't known. */
  why(target, value) {
    return attempt6(() => this.#why(target, value));
  }
  #why(target, value, fake) {
    const p = this.#labelled(), out = this.find(target), key = out ? out.key : target, e = p?.find(key) || p && out?.late && p.#again(out);
    if (!e || out && (e.kind !== out.kind || show(e.value) !== show(out.value))) return null;
    return why(this.source, e.node, value, { lits: this.lits, locked: this.opts.locked, dates: p.dates, raw: e.value, fake });
  }
  #cause(kind, target, value) {
    const because = attempt6(() => this.#why(target, value, kind === "formula"));
    return kind !== "formula" || ["count", "date", "random", "lost", "outside", "comparison", "name"].includes(because?.kind) || because?.sure ? because : null;
  }
  /** The same for a dragged shape: `build` finds the number to move in a program, `to` says where it should go, `lit` is the number being changed. */
  whyMove(build, to, tol, lit) {
    return attempt6(() => this.#whyMove(build, to, tol, lit));
  }
  #whyMove(build, to, tol, lit) {
    const own4 = build(this);
    if (own4?.d >= LOST) return { kind: "much", reason: MUCH };
    const p = this.#labelled(), n = p && build(p);
    if (!(n instanceof N) || typeof n.v !== "number" || u(own4) !== n.v) return null;
    const target = to(n.v), goal = { num: n, target, accept: (x) => Math.abs(x - target) <= tol }, { list: list2, lockedOut } = this.solve([goal], n);
    if (!list2.length && lockedOut) return lockedReason(this.source, lockedOut);
    const c = lit && list2.find((c2) => c2.lit.id === lit.id);
    if (c) return this.#flip(c, (q) => Math.abs(u(build(q)) - target) <= tol * 1.5);
    const fake = list2.length > 0 && unwritten(own4) && list2.every((c2) => fakes(c2, own4));
    if (fake) {
      const because = why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, fake });
      return because && because.kind !== "none" && because.kind !== "unknown" ? because : { kind: "formula", reason: "This is worked out from a count or another value that is not written in your code, so there is no number here to drag." };
    }
    if (list2.length && !lit) return null;
    return why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, only: lit?.id });
  }
  #flip(c, works2, key, asked) {
    if (this.clock) return null;
    const src = splice(this.source, c), a = this.#labelled(), b = a && this.#labelled(src);
    return b ? flipped(this.source, c, a, b, (force) => this.#labelled(src, force), (q) => !!q && !q.error && works2(q), key, asked) : null;
  }
  /** Would changing this name hurt? It must not swallow another one, or leave behind code that still uses the old one. */
  #misnamed(c, p, key, before2, after) {
    const { from: from2, to } = c.name, no = (reason, at2) => ({ kind: "name", reason, ...at2 ? { where: place(this.source, at2) } : {} });
    if (taken(c.name.key, to)) return no(`There is already a \u201C${to}\u201D here, so this would make two into one.`);
    const same2 = p && before2.size === after.size && [...before2.keys()].every((k) => after.has(k));
    if (same2) {
      const [a, b] = [new Map(before2), new Map(after)];
      a.delete(key.was);
      b.delete(key.now);
      if (onlyRenamed(a, b, from2, to)) return null;
    }
    const spots2 = written3(this, [from2, to], new Set([c, ...c.more].map((e) => e.lit.id))).filter((w2) => this.source.slice(w2.start, w2.end).includes(w2.name));
    const w = spots2.find((w2) => w2.name === from2) || p && spots2[0];
    if (w) {
      const at2 = place(this.source, w);
      return w.name === from2 ? no(`\u201C${from2}\u201D is also used by name in \`${at2.text.replace(/`/g, "'").slice(0, 60)}\` (line ${at2.line}), so changing it here would break that.`, w) : no(`\u201C${to}\u201D already means something in \`${at2.text.replace(/`/g, "'").slice(0, 60)}\` (line ${at2.line}), so using it here would change other things.`, w);
    }
    return !p || same2 ? null : no(`Changing \u201C${from2}\u201D would also change how many things are shown.`);
  }
  rerun(source2, clock) {
    this.dispose();
    return run(source2, this.opts, clock, this.#most(source2));
  }
  /** A try that makes a loop endless should not cost seconds: allow far more turns and calls than today's, and no more. */
  #most(source2) {
    return source2 === this.source ? void 0 : { loops: Math.min(this.opts.maxLoops ?? TURNS, Math.max(1e5, this.phase.ticks * 20)), calls: Math.max(1e5, this.phase.calls * 20) };
  }
  /**
   * Make an output read `value` by rewriting the source.
   * Returns { ok, source, program, change, choices, also, note } or { ok:false, reason }.
   */
  edit(target, value, how) {
    const out = this.find(target);
    if (out?.late && show(out.value) !== String(value)) return this.#no({ kind: "late", reason: SAYS.late });
    return this.#remember(this.#now(target, value, how), out?.key ?? target, value);
  }
  /** What a refusal offered can be picked from the program that it came with: `edit(target, value, { pick })`. */
  #remember(r, key, value) {
    if (r.program) r.program.offers = r.ok || !r.choices?.length || r.ask ? void 0 : { source: r.program.source, key, value: String(value), list: r.choices };
    return r;
  }
  #now(target, value, how) {
    const g = this.#edit(target, value, how), end = this.#end(), next2 = (x) => within(end, () => g.next(x));
    let ran = false;
    try {
      let s = next2();
      while (!s.done) {
        const { from: from2, source: source2, check, back } = s.value;
        let x = null;
        if (check) x = check.mismatch();
        else if (back) x = this.#back();
        else if (from2) try {
          ran = true;
          x = within(end, () => from2.rerun(source2));
        } catch (e) {
          s = g.throw(e);
          continue;
        }
        s = next2(x);
      }
      return s.value;
    } catch (e) {
      if (!(e instanceof TooLong)) throw e;
      return { ok: false, kind: "slow", reason: SAYS.slow, source: this.source, program: ran ? this.#back() : this };
    }
  }
  /** When an edit has to be done. It leaves a moment to put a page back as it was. */
  #end() {
    return Date.now() + EDIT - (this.#page() ? Math.min(this.took, 1e3) : 0);
  }
  #page() {
    const { window: window2, reset: reset2, html, console: console2 } = this.opts;
    return !!(window2 || reset2 || html || console2 || this.late);
  }
  /** The program as it was, after others have run. Only a page, or something still waiting, has to be started again. */
  #back() {
    return this.#page() ? this.rerun(this.source) : this;
  }
  /**
   * The same edit for a program that goes on after its first run. Every run is followed to its end (or, when it has
   * none, for a fixed number of steps), and so is the plain program it is checked against. Resolves to what `edit`
   * returns, plus `settled`: whether the program came to an end. Set `signal.stopped` and dispose of `signal.now` to give up.
   */
  async editLater(target, value, how) {
    const r = await this.#later(target, value, how);
    return r.program && r.kind !== "stopped" ? this.#remember(r, r.asked ?? this.find(target)?.key ?? target, value) : r;
  }
  async #later(target, value, { was, out: seen, signal = {}, ...how } = {}) {
    const old = this.find(target) || seen, G = this.opts.window || globalThis;
    if (old && (same(old.value, value) || show(old.value) === String(value))) return this.edit(target, value);
    if (old && !old.late && !this.clock && !this.late && !this.opts.window && !this.opts.html && (was === void 0 || was === show(old.value))) return { ...this.edit(target, value, how), settled: true };
    const end = this.#end();
    if (was === void 0 && old) was = show(old.value);
    let steps = LIMITS2.steps, base = null, last2 = this;
    const follow3 = async (source2, from2, until2, strict = true) => {
      if (last2 !== from2) last2.dispose();
      const clock = new Clock(G);
      const p = signal.now = last2 = within(end, () => from2.rerun(source2, clock));
      p.after = p.error ? { errors: [], steps: 0, quiet: true } : await settle(clock, { steps, until: Math.min(until2, end), strict, signal });
      p.lateHtml = this.opts.html?.();
      this.opts.ran?.();
      return p;
    };
    const check = async (p) => {
      if (this.opts.verify === false || this.opts.skipCheck?.(p.source)) return null;
      const clock = new Clock(G);
      try {
        const q = plainRun(ownTimers(p.source, p.ast), this.opts, clock), logs = p.logs.length, first = p.mismatch(q);
        if (first || p.error) return first;
        const end2 = await settle(clock, { steps, until: Math.min(Date.now() + LIMITS2.one, end), strict: true, signal });
        if (end2.errors.join("\n") !== p.after.errors.join("\n")) return end2.errors.length ? "the plain program failed later: " + end2.errors[0] : "only the traced program failed later: " + p.after.errors[0];
        if (end2.steps !== p.after.steps || end2.quiet !== p.after.quiet) return "it waits a different number of times";
        if (q.logs.length !== logs || q.logs.some((x, i2) => x !== p.logs[i2])) return "what it prints later differs";
        const html = q.page();
        if (html !== void 0 && html !== p.lateHtml) return "its page differs later";
        return null;
      } finally {
        clock.stop();
      }
    };
    const done = (r) => {
      if (signal.stopped) throw new Halt("stopped");
      const p = r.program;
      signal.now = null;
      if (p.clock) {
        if (p.after.quiet) p.clock.release();
        else r.program = p.rerun(p.source);
      }
      return { ...r, settled: base ? base.after.quiet : void 0 };
    };
    try {
      base = await follow3(this.source, this, Date.now() + LIMITS2.look, false);
      if (!base.after.quiet) steps = base.after.steps;
      const out = base.find(target) || old && base.#again(old, was), no = (kind, k = kind) => done({ ...base.#no({ kind: k, reason: SAYS[kind] }) });
      if (!out) return !base.after.quiet ? no(old && !old.el ? "endless" : "moving", old && !old.el ? "late" : "moving") : old?.late ? no(old.used ? "used" : "outside", "late") : no("gone");
      if (was !== void 0 && show(out.value) !== was) return no(base.after.quiet ? "differs" : "moving");
      if (this.offers && this.offers.key === (old?.key ?? target)) base.offers = { ...this.offers, key: out.key };
      const g = base.#edit(out.key, value, how), next2 = (x) => within(end, () => g.next(x));
      let s = next2();
      while (!s.done) {
        const { from: from2, source: source2, check: p, labels, back } = s.value;
        let x = null;
        if (p) x = await check(p);
        else if (back) {
          s = next2(await follow3(this.source, base, Date.now() + LIMITS2.one));
          continue;
        } else if (labels) await base.#labelLater(steps, signal, end);
        else try {
          x = await follow3(source2, from2, Date.now() + LIMITS2.one);
          if (x.after.errors.length && x.after.errors.join("\n") !== base.after.errors.join("\n")) throw new Error(x.after.errors[0]);
          if (base.after.quiet && !x.after.quiet) throw new Error("It no longer ends.");
        } catch (e) {
          if (e instanceof Halt) throw e;
          s = g.throw(e);
          continue;
        }
        s = next2(x);
      }
      return done({ ...s.value, asked: out.key });
    } catch (e) {
      if (!(e instanceof Halt || e instanceof TooLong)) throw e;
      if (e.why === "stopped") {
        last2.dispose();
        return { ok: false, kind: "stopped", reason: SAYS.stopped, source: this.source, program: this };
      }
      return { ok: false, kind: "slow", reason: SAYS.slow, source: this.source, program: last2.rerun(this.source) };
    }
  }
  /** `why`, for an output that came later. */
  async whyLater(target, value) {
    await this.#labelLater(LIMITS2.steps);
    return this.why(target, value);
  }
  async #labelLater(steps, signal, end = Infinity) {
    if (this.explained === null || this.explained?.after) return;
    const clock = new Clock(this.opts.window || globalThis);
    this.explained = void 0;
    const p = within(end, () => this.#labelled(this.source, void 0, clock));
    try {
      if (p) p.after = await settle(clock, { steps, until: Math.min(Date.now() + LIMITS2.look, end), signal });
    } finally {
      p?.dispose();
      clock.stop();
    }
  }
  /** Finds the edit. Asks whoever drives it to run a program (`from`, `source`), to check one, or to get labels ready. */
  *#edit(target, value, { pick } = {}) {
    const out = this.find(target);
    if (!out) return this.#no(this.why(target, value) || { kind: "gone", reason: "That output no longer exists." });
    if (same(out.value, value) || show(out.value) === String(value)) return { ok: true, unchanged: true, source: this.source, program: this, choices: [], also: [], note: "" };
    const unknown = { kind: "unknown", reason: typeof out.value === "boolean" ? "This is a yes/no answer, so there is no single number to change." : "This did not come from a number or text in your code that Backwrite can find." };
    const { goals, list: list2, reason, kind, lockedOut, silly, where } = out.node ? this.options(target, value) : { goals: [], list: [] }, mode = this.opts.choose;
    const own4 = pick !== void 0 && this.offers?.source === this.source && this.offers.key === out.key && this.offers.value === String(value) ? this.offers.list[pick] : void 0;
    if (!list2.length && !own4) {
      const ran2 = { n: 0 }, found2 = !lockedOut && !silly && mode === void 0 && !/^(date|number)$/.test(kind) && (yield* this.#guess(out, value, goals, [], ran2));
      if (found2) return found2;
      const near3 = out.node && !lockedOut && !reason && !out.blind && (yield* this.#nearest(out, value, ran2));
      let back2 = ran2.n ? yield { back: true } : this;
      yield { labels: true };
      const seen = !out.node ? this.why(target, value) || unknown : lockedOut ? lockedReason(this.source, lockedOut) : (!silly || unwritten(out.node)) && this.#cause(kind, target, value) || (reason ? { reason, kind, ...where && { where } } : out.blind ? unknown : { kind: "none", reason: near3 || NONE2 });
      const because2 = near3 && seen.unsure ? { kind: "none", reason: near3 } : seen;
      const { reads: reads2, ...no } = /^(several|none|unknown)$/.test(because2.kind) && !because2.sure && this.#home(out, value, ran2) || because2;
      const choices = lockedOut ? [] : reads2 === void 0 ? offers(out.value, value, ran2.home ? [ran2.home] : []) : yield* this.#reading(out, reads2);
      if (reads2 !== void 0) back2 = yield { back: true };
      return { ...this.#no(no), ...choices.length && { choices }, program: back2 };
    }
    if (!own4 && mode === "ask" && pick === void 0 && (list2.length > 1 || list2[0].works)) return { ok: false, ask: true, reason: list2.length > 1 ? "More than one change would work. Pick one." : list2[0].no.kind === "caption" || list2[0].lit.role === "loop" ? `${list2[0].no.reason} Pick it if that is what you mean.` : "Only a number inside a formula could do this. Pick it if that is what you mean.", choices: list2, source: this.source, program: this };
    const goal = own4?.reads ?? value, tries = own4 ? [own4] : pick !== void 0 ? [list2[pick]].filter(Boolean) : typeof mode === "function" ? [mode(list2)].filter(Boolean) : list2.filter((c, i2) => !c.works && list2.findIndex((o) => o.start === c.start && o.text === c.text) === i2).slice(0, 8);
    const only = pick !== void 0 || typeof mode === "function" ? [] : list2.filter((c) => c.works).slice(0, 3);
    tries.push(...only);
    const before2 = this.#snapshot(), tried = [], ran = { n: 0 };
    const does = [];
    let why2 = "", because = null, fails = null, broke = null, soft = null;
    let kept = null, moved = false, slowed = false;
    const until2 = Date.now() + 2500, near2 = (c) => (o) => o !== c && (o.score === void 0 ? c.score === void 0 : Math.abs(o.score - c.score) < 1);
    for (const c of tries) {
      if (kept) {
        if (Date.now() > kept.until || late() || only.includes(c)) break;
        if (!near2(kept.c)(c)) continue;
        moved = true;
      }
      if (Date.now() > until2 || late()) {
        const back2 = yield { back: true };
        return { ...this.#no({ kind: "slow", reason: SAYS.slow }), program: back2 };
      }
      let edit = c, p, ok = false, key = out.key;
      for (let round = 0; round < 4 && edit && (!round || Date.now() < until2); round++) {
        const source2 = splice(round ? p.source : this.source, edit);
        try {
          p = yield { from: round ? p : this, source: source2 };
        } catch (e) {
          if (!round) tried.push({ c, error: String(e?.message ?? e) });
          break;
        }
        if (!round) tried.push(this.#seen(c, p, out));
        if (p.error instanceof TooLong) {
          slowed = true;
          break;
        }
        if (p.error) {
          broke ||= { c, p };
          if (!this.error) fails ||= failed(this.source, c, p.error);
          break;
        }
        const now2 = p.find(out.key);
        if (own4?.reads !== void 0) {
          ok = !!now2 && show(now2.value) === goal;
          break;
        }
        if (this.#matches(now2, goal, out.value)) {
          ok = true;
          break;
        }
        const elsewhere = [...p.outputs.values()].find((o) => o.site === out.site && o.kind === out.kind && o.key !== key && o.node && this.#matches(o, value) && allLits(o.node).has(c.lit.id));
        if (elsewhere) {
          ok = true;
          key = elsewhere.key;
          break;
        }
        edit = now2?.node && c.leaf?.t === "lit" && c.lit.role !== "loop" ? p.options(out.key, value).list.find((o) => o.lit.id === c.lit.id) : null;
      }
      if (!ok) {
        if (c.name) because ||= this.#misnamed(c, null);
        continue;
      }
      if (only.includes(c)) {
        soft ||= c;
        does.push(c);
        continue;
      }
      const bad = yield { check: p };
      if (bad) {
        why2 = "Refused: tracing this program changes how it behaves (" + bad + ").";
        continue;
      }
      const lit = p.lits[c.lit.id], after = p.#snapshot(), no = c.name && this.#misnamed(c, p, { was: out.key, now: key }, before2, after);
      if (no) {
        because ||= no;
        continue;
      }
      const { also, note: rest2 } = compare(before2, after, out.key, key), loses = also.some((a) => a.to === void 0), says2 = show(p.find(key).value);
      const note2 = [own4 || typeof value !== "string" || typeof p.find(key).value !== "string" || says2 === value ? "" : `The program writes this as \u201C${says2.trim()}\u201D.`, rest2].filter(Boolean).join(" ");
      if (kept && loses) continue;
      const close2 = list2.filter((o) => o !== c && o.score !== void 0 && c.score !== void 0 && Math.abs(o.score - c.score) < 0.5).length > 0;
      const r = { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw, ...c.more?.length ? { more: c.more.map((e) => {
        const l = p.lits[e.lit.id];
        return { id: l.id, label: l.label, start: l.start, end: l.end, before: e.before, after: l.raw };
      }) } : {} }, ...own4 ? { choices: [], chosen: -1, ...own4.reads !== void 0 && { reads: own4.reads } } : { choices: list2, chosen: list2.indexOf(c) }, close: close2, also, note: note2, key, moved: key !== out.key };
      if (!loses || this.took > 100 || !tries.slice(tries.indexOf(c) + 1).some((o) => near2(c)(o) && !only.includes(o))) return r;
      kept = { c, r, until: Math.min(until2, Date.now() + 500) };
    }
    if (kept) return moved ? { ...kept.r, program: yield { from: this, source: kept.r.source } } : kept.r;
    if (soft && !why2 && !because) {
      for (const aside2 of mode !== void 0 ? [] : [...tries.length > only.length ? [false] : [], ...soft.no.kind !== "caption" ? [true] : []]) {
        const found2 = yield* this.#guess(out, value, goals, list2, Object.assign(ran, { aside: aside2 }));
        if (found2) return found2;
      }
      const back2 = yield { back: true };
      yield { labels: true };
      const { silly: silly2, sure, ...no } = soft.no, reason2 = does.length > 1 ? several(no.reason) : no.reason, choices = does.filter(neat);
      return { ...this.#no(!sure && soft.no.kind !== "caption" && this.#cause("formula", target, value) || { ...no, reason: reason2, ...choices.length && { choices } }), program: back2 };
    }
    const found = !why2 && !because && mode === void 0 && pick === void 0 && (yield* this.#guess(out, value, goals, list2, ran));
    if (found) return found;
    const slow = late() || slowed, soon = Math.min(until2, Date.now() + 1500);
    for (const c of why2 || because ? [] : tries.slice(0, 3).filter((c2) => c2.lit.role !== "loop")) if (Date.now() < soon && (because = within(soon, () => attempt6(() => this.#flip(c, (q) => this.#matches(q.find(out.key), value), out.key, value))))) break;
    const back = yield { back: true };
    if (!because && !why2 && !slow && this.opts.held?.()) {
      for (const c of tries.slice(0, 3)) if (attempt6(() => this.#matches(this.#labelled(splice(this.source, c), void 0, void 0, true)?.find(out.key), value))) {
        because = { kind: "saved", where: place(this.source, c), reason: `Changing ${nameLit(this.source, c.lit)} would do that, but this page has saved a copy of it, and shows what it saved instead of what the code says.` };
        break;
      }
    }
    if (!because && !why2 && broke && !tries.every((c) => c.guess)) because = { kind: "moved", where: place(this.source, broke.c), reason: `Changing ${nameLit(this.source, broke.c.lit)} to ${broke.c.text} makes the program fail: \u201C${broke.p.error.message}\u201D.` };
    if (!because && !why2 && tries.every((c) => c.guess)) because = this.#home(out, value, ran) || ((w) => w?.unsure ? null : w)(this.why(target, value));
    if (!because && !why2) {
      const w = this.why(target, value);
      because = w?.sure ? w : fails;
    }
    const close = own4 || why2 ? [] : offers(out.value, value, tried);
    if (because) return { ok: false, ...close.length && { choices: close }, ...because, source: this.source, program: back };
    if (!why2 && slow) return { ok: false, kind: "slow", reason: SAYS.slow, source: this.source, program: back };
    return { ok: false, kind: why2 ? "unsafe" : "moved", reason: why2 || attempt6(() => whyNot(out.node, out.value, value, tried, (l) => nameLit(this.source, l))) || "Changing the code to do that would also move something this output depends on, so it cannot reach that value.", ...close.length && { choices: close }, source: this.source, program: back };
  }
  /** Changes that the trail doesn't lead to. Each is only a guess: it counts when the whole output then reads exactly as asked, and nothing else is lost. */
  *#guess(out, value, goals, list2, ran) {
    const old = String(out.value), text = String(value), before2 = this.#snapshot(), locked = this.opts.locked || (() => false), until2 = Date.now() + 1200, done = new Set(list2.map((c) => c.start + ":" + c.text));
    if (out.late && !this.clock || old === text || old.length > 5e3 || this.took > 250) return null;
    const honest = (c) => {
      try {
        return !never(c, out.node) && !onlyPicked(c, out.node) && !caption(this.ast, this.lits, c, out.node, locked);
      } catch {
        return false;
      }
    };
    const change2 = (lit, to) => ({ lit, start: lit.start, end: lit.end, text: textFor(to, lit), from: lit.value, to, kind: "text" });
    let cost = this.took;
    const run2 = function* (c, home2) {
      if (Date.now() + cost > until2 || late()) return null;
      const t = Date.now();
      ran.n++;
      try {
        const p = yield { from: this, source: splice(this.source, c) };
        if (home2) ran.home ||= this.#seen(c, p, out);
        return p.error ? null : p;
      } catch {
        return null;
      } finally {
        cost = Math.max(cost, Date.now() - t);
      }
    }.bind(this);
    const attemptOne = function* (c, home2) {
      const key = c.start + ":" + c.text;
      if (done.has(key) || locked(c.lit)) return null;
      done.add(key);
      const p = yield* run2(c, home2), now2 = p?.find(out.key);
      if (!now2 || show(now2.value) !== text) return null;
      const after = p.#snapshot();
      if (!intact(before2, after) || (yield { check: p })) return null;
      const lit = p.lits[c.lit.id], { also, note: note2 } = compare(before2, after, out.key);
      c = { ...c, label: c.lit.label, role: c.lit.role, before: c.lit.raw };
      return { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw }, choices: [c, ...list2], chosen: 0, close: false, also, note: note2, key: out.key, moved: false };
    }.bind(this);
    if (ran.aside) {
      const lits = typeof out.value === "string" && old.length <= 200 ? [...new Map(leaves(out.node).filter((l) => l.t === "lit").map((leaf) => [leaf.id, { kind: "number", leaf, lit: this.lits[leaf.id], from: leaf.v, role: this.lits[leaf.id].role }])).values()].filter((c) => chosen(c) && Math.abs(c.from) > 1 && !c.lit.works && !c.lit.soft) : [];
      for (const c of lits.sort((a, b) => Math.abs(b.from) - Math.abs(a.from)).slice(0, 3)) {
        const h = aside(c.from, old, text);
        let s = h.next();
        while (!s.done && Date.now() < until2) {
          const p = yield* run2(editFor(c.leaf, s.value, this.lits));
          s = h.next(p?.find(out.key)?.value);
        }
        if (s.done && s.value !== null) {
          const r = yield* attemptOne(editFor(c.leaf, s.value, this.lits));
          if (r) return r;
        }
      }
      return null;
    }
    const inPlace = new Set(out.node ? flat(out.node).filter((p) => p.t === "lit").map((p) => p.id) : []);
    if (typeof out.value === "string") {
      for (const [l, to] of homes2(this.lits.filter((l2) => !inPlace.has(l2.id)), old, text)) {
        const r = yield* attemptOne(change2(l, to), true);
        if (r) return r;
      }
      const more = out.node && attempt6(() => {
        const goals2 = follow(out.node, text, textGoals);
        return this.solve(goals2, out.node).list.filter((c) => !c.more?.length && !fakes(c, c.goal) && honest(c));
      }) || [];
      for (const c of more.slice(0, 5)) {
        const r = yield* attemptOne(c);
        if (r) return r;
      }
    }
    const read3 = reader(old, text), want = read3(text);
    const feeds = [...new Set(goals.map((g) => g.num).filter(Boolean))].slice(0, 2).flatMap((num2) => leaves(num2).filter((l) => l.t === "lit").map((leaf) => {
      const lit = this.lits[leaf.id];
      return { kind: "number", leaf, lit, from: leaf.v, role: lit.role, num: num2 };
    }));
    if (Number.isFinite(want) && Number.isFinite(read3(old))) for (const c of feeds.filter((c2, i2) => chosen(c2) && !fakes(c2, c2.num) && honest(c2) && feeds.findIndex((o) => o.lit === c2.lit) === i2).slice(0, 4)) {
      const h = hunt2(c.from, read3(old), want);
      let s = h.next();
      while (!s.done && Date.now() < until2) {
        const p = yield* run2(editFor(c.leaf, s.value, this.lits)), now2 = p?.find(out.key);
        s = h.next(now2 ? read3(now2.value) : NaN);
      }
      if (s.done && s.value !== null) {
        const r = yield* attemptOne(editFor(c.leaf, s.value, this.lits));
        if (r) return r;
      }
    }
    if (Number.isFinite(want) && Number.isFinite(read3(old))) for (const lit of numerals(this.lits).filter((l) => !locked(l) && !inPlace.has(l.id)).slice(0, 3)) {
      const h = numeral(lit.value, read3(old), want);
      let s = h.next();
      while (!s.done && Date.now() < until2) {
        const now2 = (yield* run2(change2(lit, s.value)))?.find(out.key);
        s = h.next(now2 ? read3(now2.value) : NaN);
      }
      if (s.done && s.value !== null) {
        const r = yield* attemptOne(change2(lit, s.value));
        if (r) return r;
      }
    }
    if (typeof out.value === "string") for (const { lit, probe, solve } of letters2(this.lits, old, text)) {
      if (locked(lit)) continue;
      const p = yield* run2(change2(lit, probe)), to = solve(p?.find(out.key)?.value), r = to && (yield* attemptOne(change2(lit, to)));
      if (r) return r;
    }
    return null;
  }
  /** Changes that make this output read `reads`, each of them tried. */
  *#reading(out, reads2) {
    const found = [], until2 = Date.now() + 1200;
    for (const c of attempt6(() => this.options(out.key, reads2).list.filter((c2) => !c2.works)) || []) {
      if (found.length === 2 || Date.now() > until2 || late()) break;
      try {
        const p = yield { from: this, source: splice(this.source, c) };
        if (!p.error && show(p.find(out.key)?.value) === reads2) found.push({ ...c, reads: reads2 });
      } catch {
      }
    }
    return found;
  }
  /** Nothing makes this number exactly, but something may come very close. Then say how close. */
  *#nearest(out, value, ran) {
    const n = out.node, t = typeof out.value === "number" ? typeof value === "number" ? value : typedNumber(value) : NaN;
    if (!n || !Number.isFinite(t)) return null;
    for (const e of [1e-12, 1e-9, 1e-7]) {
      const c = attempt6(() => this.solve([{ num: n, target: t, accept: (x) => Math.abs(x - t) <= e * Math.max(1, Math.abs(t)) }], n).list[0]);
      if (!c) continue;
      let says2;
      try {
        ran.n++;
        const p = yield { from: this, source: splice(this.source, c) };
        if (!p.error) says2 = p.find(out.key)?.value;
      } catch {
      }
      return typeof says2 === "number" && says2 !== out.value && Math.abs(says2 - t) <= 1e-6 * Math.max(1, Math.abs(t)) ? whyNot(n, out.value, t, [{ c, says: says2 }], (l) => nameLit(this.source, l)) : null;
    }
    return null;
  }
  /** The same words are written in the code, but changing them there showed something else. */
  #home(out, value, { home: home2 }) {
    const reason = home2 && String(home2.says) !== String(out.value) && attempt6(() => whyNot(out.node, out.value, value, [home2], (l) => nameLit(this.source, l)));
    return reason ? { kind: "moved", reason } : null;
  }
  /** What a try showed, for `whyNot`. */
  #seen(c, p, out) {
    return { c, turns: p.phase.ticks !== this.phase.ticks, count: p.outputs.size !== this.outputs.size, ...p.error ? { error: String(p.error.message) } : { says: p.find(out.key)?.value } };
  }
  #no({ unsure, reads: reads2, ...because }) {
    return { ok: false, ...because, source: this.source, program: this };
  }
  /** What every output reads. `there` maps those that are on show now, and not only after a click, to their kind. */
  #snapshot() {
    const m = new Map([...this.outputs].map(([k, o]) => [k, show(o.value)]));
    m.there = new Map([...this.outputs].filter(([, o]) => (!o.late || this.clock && this.after?.quiet) && o.el?.isConnected !== false).map(([k, o]) => [k, o.kind]));
    return m;
  }
};
var failed = (source2, c, e) => c.kind === "number" && !c.more?.length && !/^Stopped/.test(e.message) ? { kind: "moved", where: place(source2, c.lit), reason: `Changing ${nameLit(source2, c.lit)} to ${String(c.text).slice(0, 40)} would do it, but then the program stops: ${String(e.message).replace(/\.$/, "").slice(0, 120)}.` } : null;
var several = (reason) => reason.replace("The only change Backwrite found for this is to", "That would take a change to");
var neat = (c) => String(c.to).replace(/\D/g, "").length <= 8;
var NONE2 = "Backwrite found no single number or text in your code that makes this say that.";
var attempt6 = (f) => {
  try {
    return f();
  } catch {
    return null;
  }
};
var MUCH = "This number takes more steps to work out than Backwrite can follow, such as a very long sum, so it can't find what to change.";
function firstUse(ast, name) {
  let at2 = null;
  (function walk3(n) {
    if (n.type === "Identifier" && n.name === name && (!at2 || n.start < at2.start)) at2 = { start: n.start, end: n.end };
    for (const k in n) {
      if (k === "property" && !n.computed || k === "key" && !n.computed && !n.shorthand) continue;
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(ast);
  return at2;
}
function run(source2, opts = {}, clock, most2) {
  const p = new Program(source2, opts, clock, most2);
  p.syncLogs = p.logs.slice();
  return p;
}

// src/structure.js
var kids4 = (n) => n.t === "key" ? [] : n.args || n.parts || (n.num ? [n.num] : n.str ? [n.str] : n.src ? [n.src] : []);
var memo = (f) => {
  const m = /* @__PURE__ */ new WeakMap();
  return (x) => {
    if (!m.has(x)) m.set(x, f(x));
    return m.get(x);
  };
};
var within4 = (a, b) => a.start >= b.start && a.end <= b.end;
var plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
var listsOf = memo((p) => {
  const src = p.source, out = [];
  const wide2 = ({ start, end }) => {
    for (; ; ) {
      let a = start - 1, b = end;
      while (/\s/.test(src[a])) a--;
      while (/\s/.test(src[b])) b++;
      if (src[a] !== "(" || src[b] !== ")") return { start, end };
      start = a;
      end = b + 1;
    }
  };
  const visit = (n, name, parent) => {
    if (n.type === "VariableDeclarator") name = n.id.name || "";
    if (n.type === "Property") name = n.key.name ?? String(n.key.value ?? "");
    if (n.type === "ArrayExpression" && n.elements.length && n.elements.every(Boolean)) {
      const same2 = parent?.type === "ArrayExpression" && parent.elements.length > 1 && n.elements.length > 1 && parent.elements.every((e) => e?.type === "ArrayExpression" && e.elements.length === n.elements.length);
      out.push({ kind: "array", start: n.start, end: n.end, name, record: same2, els: n.elements.map(wide2) });
    }
    for (const k in n) {
      const v = n[k];
      if (Array.isArray(v)) {
        for (const x of v) if (x && typeof x.type === "string") visit(x, name, n);
      } else if (v && typeof v.type === "string") visit(v, name, n);
    }
  };
  visit(p.ast, "", null);
  for (const l of p.lits) {
    if (l.kind === "num" || l.kind === "key" || !l.value?.includes("\n") || l.value.includes("<") || l.raw.includes("\\\\")) continue;
    if (l.kind === "tpl" && (src[l.start - 1] !== "`" || src[l.end] !== "`")) continue;
    const a = l.kind === "tpl" ? l.start : l.start + 1, b = l.kind === "tpl" ? l.end : l.end - 1;
    const els = [], re = /\\n|\r?\n/g, raw = src.slice(a, b);
    let at2 = 0, v = 0, m;
    const values = l.value.split("\n"), add = (e) => {
      const t = values[els.length] ?? "";
      els.push({ start: a + at2, end: a + e, vs: v, ve: v + t.length });
      v += t.length + 1;
    };
    while (m = re.exec(raw)) {
      add(m.index);
      at2 = re.lastIndex;
    }
    add(raw.length);
    if (els.length === values.length) out.push({ kind: "lines", start: l.start, end: l.end, name: l.label || src.slice(0, a).match(/([\w$]+)\s*=\s*[`'"]$/)?.[1] || "", lit: l.id, els });
  }
  return out.sort((x, y) => x.end - x.start - (y.end - y.start));
});
var homes3 = memo((p) => {
  const lists = listsOf(p), seen = /* @__PURE__ */ new Map();
  return (pos) => {
    if (!seen.has(pos)) seen.set(pos, lists.flatMap((l) => {
      if (pos < l.start || pos >= l.end) return [];
      const k = l.els.findIndex((e) => pos >= e.start && (pos < e.end || pos === e.start));
      return k < 0 ? [] : [[l, k]];
    }));
    return seen.get(pos);
  };
});
function trail2(p, root3) {
  const order = [], seen = /* @__PURE__ */ new Set(), stack = [[root3, 0]], count2 = /* @__PURE__ */ new Map([[root3, 1]]), out = /* @__PURE__ */ new Map();
  if (!(root3 instanceof N)) return out;
  const lines = new Map(listsOf(p).filter((l) => l.kind === "lines").map((l) => [l.lit, l]));
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top;
    if (!i2 && seen.has(n)) {
      stack.pop();
      continue;
    }
    seen.add(n);
    const ks = kids4(n);
    if (i2 < ks.length) {
      top[1]++;
      if (!seen.has(ks[i2])) stack.push([ks[i2], 0]);
    } else {
      order.push(n);
      stack.pop();
    }
  }
  const add = (pos, c) => out.set(pos, Math.min((out.get(pos) || 0) + c, 1e9));
  for (const n of order.reverse()) {
    let from2 = n.t === "sub" ? n.src : null;
    while (from2?.t === "cat" && from2.parts.length === 1) from2 = from2.parts[0];
    const c = count2.get(n), table2 = from2?.t === "lit" && lines.get(from2.id);
    if (!c) continue;
    if (table2) {
      for (const e of table2.els) if (e.vs < n.e && e.ve > n.s) add(e.start, c);
      continue;
    }
    if (n.t === "lit") {
      const l = lines.get(n.id);
      if (l) l.els.forEach((e) => add(e.start, c));
      else add(p.lits[n.id].start, c);
    }
    for (const k of kids4(n)) count2.set(k, Math.min((count2.get(k) || 0) + c, 1e9));
  }
  return out;
}
var mask = (s) => String(s).replace(/[-+]?\d[\d.,]*/g, "#").replace(/\s+/g, " ").trim();
var rootOf = (p) => p.opts.root;
var pathOf = (el, root3) => {
  const path = [];
  for (; el !== root3; el = el.parentNode) {
    if (!el?.parentNode) return null;
    path.unshift([...el.parentNode.children].indexOf(el));
  }
  return path;
};
var follow2 = (path, root3) => path.reduce((e, i2) => e?.children[i2], root3);
var RULE = /^(br|hr|script|style)$/i;
function look2(p, where) {
  const items = [];
  const item = (tag, more) => {
    const x = { tag, uses: /* @__PURE__ */ new Map(), text: /* @__PURE__ */ new Set(), free: "", ...more };
    items.push(x);
    return x;
  };
  const rooted = (n) => trail2(p, n).size > 0;
  const feed = (x, node, plain2) => {
    for (const [pos, c] of trail2(p, node)) {
      x.uses.set(pos, (x.uses.get(pos) || 0) + c);
      if (!plain2) x.text.add(pos);
    }
  };
  if (where.kind === "log") for (const o of p.logged) {
    const x = item("log " + o.site, { key: o.key });
    if (o.node && rooted(o.node)) feed(x, o.node);
    else x.free = mask(o.value);
  }
  if (where.kind === "return") {
    let v = p.traced;
    for (const k of where.path) v = v?.[k];
    if (!Array.isArray(v)) return null;
    const base = ["return", ...where.path].join(".") + ".";
    v.forEach((_, i2) => {
      const x = item("row", { key: base + i2 });
      for (const [k, o] of p.outputs) if (k === base + i2 || k.startsWith(base + i2 + ".")) feed(x, o.node);
    });
  }
  if (where.kind === "page") {
    const box = follow2(where.path, rootOf(p));
    if (!box) return null;
    const byEl = /* @__PURE__ */ new Map(), latest = /* @__PURE__ */ new Map();
    for (const el of box.children) if (!RULE.test(el.localName)) byEl.set(el, item(el.localName, { el }));
    for (const o of p.outputs.values()) {
      if (!o.el || o.node && !rooted(o.node)) continue;
      let e = o.el;
      while (e && e.parentNode !== box) e = e.parentNode;
      if (!byEl.has(e)) continue;
      if (!latest.has(o.el)) latest.set(o.el, /* @__PURE__ */ new Map());
      latest.get(o.el).set(o.kind + o.name, [byEl.get(e), o]);
    }
    for (const m of latest.values()) for (const [x, o] of m.values()) if (o.node) feed(x, o.node, o.kind !== "text");
    for (const x of items) {
      const w = x.el.ownerDocument.createTreeWalker(x.el, 4);
      let t;
      while (t = w.nextNode()) if (!latest.get(t)?.has("textundefined") && !latest.get(t.parentNode)?.has("textundefined")) x.free += mask(t.data) + " ";
    }
  }
  const home2 = homes3(p), owners = /* @__PURE__ */ new Map(), litAt = new Map(p.lits.map((l) => [l.start, l]));
  for (const x of items) {
    x.by = /* @__PURE__ */ new Map();
    x.shape = /* @__PURE__ */ new Set();
    for (const [pos, c] of x.uses) {
      const h = home2(pos);
      if (!h.length) x.shape.add(pos);
      for (const [l, k] of h) {
        if (!x.by.has(l)) x.by.set(l, []);
        x.by.get(l).push([pos, k, c]);
      }
    }
  }
  const lists = listsOf(p).filter((l) => items.some((x) => x.by.has(l)));
  const deco = memo((l) => l.kind === "array" && items.every((x) => (x.by.get(l) || []).every(([pos]) => {
    const t = litAt.get(pos);
    return t && t.kind === "str" && !(parseFloat(t.value) === +t.value) && !x.text.has(pos);
  })));
  const own4 = (l) => {
    if (owners.has(l)) return owners.get(l);
    const peers = /* @__PURE__ */ new Map();
    for (const x of items) if (x.by.has(l)) {
      if (!peers.has(x.tag)) peers.set(x.tag, []);
      peers.get(x.tag).push(x);
    }
    const users = /* @__PURE__ */ new Map(), least = /* @__PURE__ */ new Map();
    for (const [tag, list2] of peers) {
      const n = /* @__PURE__ */ new Map();
      for (const x of list2) for (const [pos] of x.by.get(l)) n.set(pos, (n.get(pos) || 0) + 1);
      users.set(tag, n);
      least.set(tag, (x, pos) => {
        let m = Infinity;
        for (const y of list2) if (y !== x) m = Math.min(m, y.uses.get(pos) || 0);
        return m;
      });
    }
    const r = items.map((x) => {
      const use = x.by.get(l);
      if (!use) return -1;
      const one = (list2) => {
        const s = new Set(list2.map((e) => e[1]));
        return s.size === 1 ? [...s][0] : null;
      };
      if (one(use) !== null) return one(use);
      const top = Math.max(...use.map((e) => e[2])), alone = peers.get(x.tag).length > 1;
      return (alone ? one(use.filter(([pos]) => users.get(x.tag).get(pos) === 1)) : null) ?? one(use.filter((e) => e[2] === top)) ?? (alone ? one(use.filter(([pos, , c]) => c > least.get(x.tag)(x, pos))) : null) ?? -2;
    });
    owners.set(l, r);
    return r;
  };
  return { items, lists, own: own4, deco };
}
function levels(p, target) {
  if (target?.nodeType) {
    const root3 = rootOf(p), out2 = [];
    let e = target.nodeType === 1 ? target : target.parentNode;
    if (!root3 || !root3.contains(e)) return null;
    for (; e !== root3; e = e.parentNode) if (!/^(td|th)$/.test(e.localName)) out2.push({ where: { kind: "page", path: pathOf(e.parentNode, root3) }, el: e });
    return out2.map((l) => ({ where: l.where, is: (x) => x.el === l.el }));
  }
  const o = p.find(target);
  if (!o) return null;
  if (o.el) return levels(p, o.el);
  if (o.kind === "log") return [{ where: { kind: "log" }, is: (x) => x.key === o.key }];
  const path = o.key.split(".").slice(1), out = [];
  for (let i2 = path.length - 1; i2 >= 0; i2--) if (/^\d+$/.test(path[i2])) {
    const key = ["return", ...path.slice(0, i2 + 1)].join(".");
    out.push({ where: { kind: "return", path: path.slice(0, i2) }, is: (x) => x.key === key });
  }
  return out;
}
function candidates(p, target) {
  const ls = levels(p, target), out = [];
  let why2 = "This was not made from a row in a list, so there is no row to change. It may come from a counting loop, or be written directly in the code.";
  if (!ls) return { out, why: "That is no longer on the page." };
  for (const { where, is } of ls) {
    const v = look2(p, where), i2 = v ? v.items.findIndex(is) : -1;
    if (i2 < 0) continue;
    for (const list2 of v.lists) {
      const own4 = v.own(list2), k = own4[i2];
      if (k === -2 && !out.length) why2 = `This depends on several rows${list2.name ? " of " + list2.name : ""}, so it is not clear which one you mean.`;
      if (k < 0 || list2.record || v.deco(list2)) continue;
      const apart2 = (l) => !within4(l, list2) && !within4(list2, l) && !v.deco(l);
      let group2 = v.items.map((_, j) => j).filter((j) => own4[j] === k);
      if (v.lists.some((l) => apart2(l) && new Set(group2.map((j) => v.own(l)[j]).filter((x) => x >= 0)).size > 1)) {
        if (!out.length) why2 = "This is made from two lists crossed with each other, so removing a row from either would change other items too.";
        continue;
      }
      out.push({ where, i: i2, list: list2, k, group: group2, with: [] });
      const pals = v.lists.filter((l) => l !== list2 && l.kind === list2.kind && l.els.length === list2.els.length && !within4(l, list2) && !within4(list2, l) && inStep(v, list2, l));
      for (const set of /* @__PURE__ */ new Set([pals.filter((l) => !v.deco(l)), pals])) if (set.length) out.push({ where, i: i2, list: list2, k, with: set, group: v.items.map((_, j) => j).filter((j) => [list2, ...set].some((l) => v.own(l)[j] === k)) });
    }
  }
  return { out, why: why2 };
}
function inStep(v, a, b) {
  const A = v.own(a), B = v.own(b), both2 = A.map((x, j) => [x, B[j]]).filter(([x, y]) => x >= 0 && y >= 0);
  if (both2.length) return both2.every(([x, y]) => x === y);
  const s = A.map((x, j) => x >= 0 ? x : B[j]).filter((x) => x >= 0);
  return s.every((x, j) => !j || x >= s[j - 1]) || s.every((x, j) => !j || x <= s[j - 1]);
}
function comma(src, i2, end) {
  while (i2 < end) {
    if (src.startsWith("//", i2)) {
      i2 = src.indexOf("\n", i2);
      if (i2 < 0) return -1;
    } else if (src.startsWith("/*", i2)) i2 = src.indexOf("*/", i2) + 2;
    else if (src[i2] === ",") return i2;
    else i2++;
  }
  return -1;
}
function place2(src, l, k) {
  const el = l.els[k], prev = l.els[k - 1], next2 = l.els[k + 1], close = l.end - 1;
  const own4 = comma(src, el.end, next2 ? next2.start : close), line = src.lastIndexOf("\n", el.start - 1) + 1;
  let nl = src.indexOf("\n", own4 < 0 ? el.end : own4 + 1);
  if (nl < 0) nl = src.length;
  const alone = line > l.start && !src.slice(line, el.start).trim() && nl < close && /^\s*(\/\*((?!\*\/).)*\*\/\s*)*(\/\/.*)?$/.test(src.slice(own4 < 0 ? el.end : own4 + 1, nl));
  return { el, prev, next: next2, own: own4, line, nl, alone, close };
}
function cuts2(src, l, k) {
  if (l.kind === "lines") return k + 1 < l.els.length ? [[l.els[k].start, l.els[k + 1].start]] : [[l.els[k - 1].end, l.els[k].end]];
  const { el, prev, next: next2, own: own4, line, nl, alone, close } = place2(src, l, k), stop = own4 < 0 ? el.end : own4 + 1;
  if (!prev && !next2 && !(src.slice(l.start + 1, el.start) + src.slice(alone ? nl : stop, close)).trim()) return [[l.start + 1, close]];
  if (alone) {
    const above = (at2) => {
      const s2 = src.lastIndexOf("\n", at2 - 2) + 1;
      return s2 > l.start && s2 < at2 && /^\s*(\/\/.*|\/\*((?!\*\/).)*\*\/\s*)$/.test(src.slice(s2, at2 - 1)) ? s2 : at2;
    };
    let s = line;
    while (above(s) !== s) s = above(s);
    if (s !== line && next2) {
      const n = src.lastIndexOf("\n", next2.start - 1) + 1;
      if (n <= nl || above(n) === n) s = line;
    }
    const c = !next2 && own4 < 0 && prev ? comma(src, prev.end, el.start) : -1;
    return [...c < 0 ? [] : [[c, c + 1]], [s, nl + 1]];
  }
  if (!next2 && prev) {
    if (!/\/\//.test(src.slice(prev.end, el.start))) return [[prev.end, el.end]];
    const c = comma(src, prev.end, el.start);
    return [[c, c + 1], [el.start, el.end]];
  }
  let j = stop;
  while (src[j] === " " || src[j] === "	") j++;
  if (/[\r\n]/.test(src[j]) && prev && !src.slice(prev.end, el.start).includes("\n")) return [[comma(src, prev.end, el.start) + 1, stop]];
  return [[el.start, j]];
}
function inserts(src, l, k) {
  const el = l.els[k], copy2 = src.slice(el.start, el.end);
  if (l.kind === "lines") {
    const sep2 = k + 1 < l.els.length ? src.slice(el.end, l.els[k + 1].start) : src.slice(l.els[k - 1].end, el.start);
    return { put: [[el.end, sep2 + copy2]], skip: sep2.length };
  }
  const { own: own4, line, nl, alone } = place2(src, l, k);
  if (alone) {
    const crlf = src[nl - 1] === "\r", lead = (crlf ? "\r\n" : "\n") + src.slice(line, el.start), at2 = crlf ? nl - 1 : nl;
    return { put: own4 < 0 ? [[el.end, ","], [at2, lead + copy2]] : [[at2, lead + copy2 + ","]], skip: lead.length };
  }
  const gaps = l.els.slice(1).map((e, i2) => src.slice(l.els[i2].end, e.start)).filter((g) => /^,\s*$/.test(g));
  const sep = gaps.length && (gaps.every((g) => g.includes("\n")) || !gaps[0].includes("\n")) ? gaps[0] : ", ";
  return { put: [[el.end, sep + copy2]], skip: sep.length };
}
function rewrite2(src, c, act) {
  const lists = [c.list, ...c.with], gone = /* @__PURE__ */ new Set(), spans2 = [];
  let out = src;
  if (act === "remove") {
    for (const l of lists) {
      gone.add(l.els[c.k].start);
      spans2.push(...cuts2(src, l, c.k));
    }
    spans2.sort((a, b) => a[0] - b[0]);
    for (const [s, e] of [...spans2].reverse()) out = out.slice(0, s) + out.slice(e);
  } else {
    const all3 = lists.flatMap((l) => {
      const { put, skip } = inserts(src, l, c.k);
      return put.map(([at2, text], i2) => ({ at: at2, text, skip: i2 === put.length - 1 ? skip : -1 }));
    }).sort((a, b) => a.at - b.at);
    let add = 0;
    for (const { at: at2, text, skip } of all3) {
      spans2.push([at2 + add, at2 + add + text.length]);
      if (skip >= 0) gone.add(at2 + add + skip);
      add += text.length;
    }
    for (const { at: at2, text } of [...all3].reverse()) out = out.slice(0, at2) + text + out.slice(at2);
  }
  return { source: out, gone, toLong: (pos) => {
    for (const [s, e] of spans2) if (pos >= s) pos += e - s;
    return pos;
  } };
}
var visible2 = (p) => rootOf(p) ? rootOf(p).innerHTML : p.logs.join("\n") + [...p.outputs.values()].filter((o) => o.kind === "return").map((o) => o.value).join("\n");
var broken = (p) => visible2(p).match(/\b(undefined|NaN)\b|Infinity/g) || [];
function compare2(long, i2, group2, gone, short3, toLong, rows, primary) {
  const ownersOf = (v, map) => v.items.map((_, j) => {
    const m = /* @__PURE__ */ new Map();
    for (const l of v.lists) if (!v.deco(l)) {
      const k = v.own(l)[j];
      if (k >= 0 && !gone.has(map(l.els[k].start))) m.set(map(l.start), map(l.els[k].start));
    }
    return m;
  });
  const id2 = (x) => x, A = ownersOf(long, id2), B = ownersOf(short3, toLong);
  const shape = (x, map) => [...x.shape].map(map).sort((a, b) => a - b).join();
  const sa = long.items.map((x) => shape(x, id2)), sb = short3.items.map((x) => shape(x, toLong));
  const same2 = (a, b) => {
    const x = long.items[a], y = short3.items[b];
    if (x.tag !== y.tag || x.free !== y.free) return false;
    if (!A[a].size) return sa[a] === sb[b];
    for (const [l, e] of A[a]) if (B[b].get(l) !== e) return false;
    return true;
  };
  const loose2 = (a) => group2.includes(a) || !A[a].size && !long.items[a].by.has(primary);
  let at2 = /* @__PURE__ */ new Set([0]);
  for (let a = 0; a < long.items.length; a++) {
    const to = /* @__PURE__ */ new Set();
    for (const b of at2) {
      if (a === i2 || loose2(a)) to.add(b);
      if (a !== i2 && b < short3.items.length && same2(a, b)) to.add(b + 1);
    }
    at2 = to;
  }
  const count2 = (v, f) => {
    const m = /* @__PURE__ */ new Map();
    v.items.forEach((x, j) => f(j) && m.set(x.tag, (m.get(x.tag) || 0) + 1));
    return m;
  };
  const all3 = count2(long, () => true), left2 = count2(short3, () => true), mine = count2(long, (j) => group2.includes(j)), idle = count2(long, (j) => !group2.includes(j) && loose2(j));
  const extra2 = rows === 1 && [...at2].some((b) => B.slice(b).every((m, j) => !m.size && !(short3.items[b + j].tag === long.items[i2].tag && sb[b + j] === sa[i2])));
  if (!at2.has(short3.items.length) && !extra2) return false;
  for (const [tag, n] of all3) if (n - (left2.get(tag) || 0) > (mine.get(tag) || 0) + Math.ceil((idle.get(tag) || 0) / rows)) return false;
  return true;
}
function offstage(p, source2) {
  const o = p.opts, quiet = { ...o, console: void 0 };
  if (!o.root || !o.plainGlobals) return run(source2, quiet);
  const { __html, ...globals } = o.plainGlobals(), body = globals.document.body;
  return run(source2, { ...quiet, globals: { ...o.globals, ...globals }, reset: void 0, ran: void 0, page: void 0, html: void 0, root: o.root === o.root.ownerDocument.body ? body : body.firstElementChild });
}
var verb = { remove: "Removing", duplicate: "Duplicating" };
var snap2 = (p, c) => ({ view: look2(p, c.where), bad: broken(p) });
function judge(was, q, c, act, w) {
  if (q.error) return `${verb[act]} this row stops the program with an error: ${q.error.message}`;
  const bad = broken(q), had = was.bad;
  if (bad.length > had.length) return `${verb[act]} this row makes the output show "${bad.find((x) => !had.includes(x)) || bad[0]}".`;
  const before2 = was.view, after = look2(q, c.where);
  if (!after) return `${verb[act]} this row changes the layout of the page around it, so the result cannot be checked.`;
  const rows = c.list.els.length;
  if (act === "remove") {
    if (compare2(before2, c.i, c.group, w.gone, after, w.toLong, rows, c.list)) return null;
    const like2 = (v, map) => v.items.filter((x) => x.tag === before2.items[c.i].tag && [...x.shape].map(map).sort().join() === [...before2.items[c.i].shape].sort().join()).length;
    return like2(after, w.toLong) >= like2(before2, (x) => x) ? "Without that row this would still be there: something else takes its place." : "Removing that row would change other items too, not just this one." + (before2.lists.length > 1 ? " They are made from more than one list." : "");
  }
  const twin = (l) => l.els.findIndex((e) => w.gone.has(e.start)), lists = after.lists.filter((l) => twin(l) >= 0);
  const group2 = after.items.map((_, j) => j).filter((j) => lists.some((l) => after.own(l)[j] === twin(l)));
  const chosen2 = before2.items[c.i], shape = [...chosen2.shape].map(w.toLong).sort().join();
  const from2 = c.list.els[c.k].start, main = lists.find((l) => l.start === w.toLong(c.list.start));
  const rel = (x, l, s) => (x.by.get(l) || []).map(([pos]) => pos - s).sort().join();
  const i2 = main ? group2.find((j) => {
    const x = after.items[j];
    return x.tag === chosen2.tag && [...x.shape].sort().join() === shape && rel({ by: /* @__PURE__ */ new Map([[main, (x.by.get(main) || []).filter((e) => e[1] === twin(main))]]) }, main, main.els[twin(main)].start) === rel({ by: /* @__PURE__ */ new Map([[c.list, chosen2.by.get(c.list).filter((e) => e[1] === c.k)]]) }, c.list, from2);
  }) : void 0;
  if (i2 === void 0) return "The copy would not show up in the output.";
  c.made = after.items[i2];
  return compare2(after, i2, group2, w.gone, before2, w.toLong, rows + 1, main) ? null : "Duplicating that row would change other items too, not just add one.";
}
function attempt7(p, c, act) {
  const lits = p.lits.filter((l) => [c.list, ...c.with].some((x) => within4(l, x.els[c.k])));
  if (act === "remove" && lits.some((l) => p.opts.locked?.(l))) return { why: "Something in this row is locked." };
  const w = rewrite2(p.source, c, act);
  let q;
  try {
    q = offstage(p, w.source);
  } catch (e) {
    return { why: `${verb[act]} this row stops the program with an error: ${e.message}` };
  }
  const why2 = judge(snap2(p, c), q, c, act, w);
  q.dispose();
  return why2 ? { why: why2 } : { w };
}
function around4(p, c) {
  const row = c.list.els[c.k], here = look2(p, c.where), own4 = here.own(c.list), uses2 = (x) => [...x.keys()].some((pos) => pos >= row.start && pos < row.end);
  const spots2 = new Set(outside(p, c.where).filter((o) => uses2(trail2(p, o.node))).map((o) => o.el || o.key));
  const totals = here.items.filter((x, j) => !c.group.includes(j) && own4[j] === -2 && uses2(x.uses));
  return spots2.size + totals.length;
}
function outside(p, where) {
  const box = where.kind === "page" && follow2(where.path, rootOf(p));
  return [...p.outputs.values()].filter((o) => o.node && (o.el ? o.el.isConnected && !(box && box !== o.el && box.contains(o.el)) : where.kind !== o.kind));
}
function shown2(p, where, start, gone, map = (x) => x) {
  return outside(p, where).filter((o) => o.kind === "text" || o.kind === "log").map((o) => {
    const s = new Set([...trail2(p, o.node).keys()].flatMap((pos) => homes3(p)(pos).filter(([l]) => map(l.start) === start).map(([l, k]) => map(l.els[k].start))));
    return s.size === 1 ? [...s][0] : null;
  }).filter((x) => x !== null && !gone.has(x)).sort((a, b) => a - b).join();
}
var tell = (p, c) => {
  const e = c.list.els[c.k], text = p.source.slice(e.start, e.end);
  return { label: c.list.kind === "lines" ? "line " + (c.k + 1) + (c.list.name ? " of " + c.list.name : "") : `${c.list.name || "list"}[${c.k}]`, start: e.start, end: e.end, text, line: p.source.slice(0, e.start).split("\n").length };
};
var refuse = (p, reason, program = p) => ({ ok: false, reason, source: p.source, program });
Program.prototype.item = function(target, act) {
  const { out, why: why2 } = candidates(this, target);
  let reason = null;
  for (const a of act ? [act] : ["remove", "duplicate"]) for (const c of out.slice(0, 12)) {
    const r = attempt7(this, c, a);
    if (r.w) return { ok: true, program: this, target, row: c, ...tell(this, c), els: c.group.map((j) => look2(this, c.where).items[j].el).filter(Boolean) };
    if (!reason || /other items/.test(r.why) && !/other items/.test(reason)) reason = r.why;
  }
  return refuse(this, reason || why2);
};
function change(p, target, act) {
  let it = target?.row && target.program === p ? target : null;
  if (!it) {
    it = p.item(target?.row ? target.target : target, act);
    if (!it.ok) return it;
  }
  const c = it.row, r = attempt7(p, c, act);
  if (r.why) return refuse(p, r.why);
  const { w } = r, info = [c.list, ...c.with].map((list2) => tell(p, { ...c, list: list2 }));
  const was = snap2(p, c), long = act === "remove" ? (x) => x : w.toLong, start = long(c.list.start), also = around4(p, c), had = shown2(p, c.where, start, w.gone, long);
  const q = p.rerun(w.source), bad = judge(was, q, c, act, w) || ((m) => m && `Refused: tracing this program changes how it behaves (${m}).`)(q.mismatch());
  if (bad) {
    q.dispose();
    return refuse(p, bad, p.rerun(p.source));
  }
  const moved = had !== shown2(q, c.where, start, w.gone, act === "remove" ? w.toLong : (x) => x);
  const note2 = [also && act === "remove" ? `It was also used in ${plural(also, "other place")}, which changed or went too.` : "", moved ? "Something else in the output now shows a different row." : ""].filter(Boolean).join(" ");
  const at2 = new Map(q.lits.map((l) => [act === "remove" ? w.toLong(l.start) : l.start, l.id])), ids = p.lits.map((l) => at2.get(act === "remove" ? l.start : w.toLong(l.start)) ?? -1);
  const rows = act === "remove" ? info : listsOf(q).flatMap((l) => l.els.flatMap((e, k) => w.gone.has(e.start) ? [tell(q, { list: l, k })] : []));
  return { ok: true, source: q.source, program: q, structure: { act, rows, note: note2, ids }, also, at: act === "duplicate" && c.made?.el ? pathOf(c.made.el, rootOf(q)) : void 0 };
}
Program.prototype.remove = function(target) {
  return change(this, target, "remove");
};
Program.prototype.duplicate = function(target) {
  return change(this, target, "duplicate");
};

// src/select.js
function selection({ win, doc, root: root3, opts, finish, typing, busy = () => false, program }) {
  let now2 = null, press = null, boxes = [];
  const color = opts.color || "#e8590c";
  const path = (el) => {
    const p = [];
    for (; el && el !== root3; el = el.parentNode) p.unshift([...el.parentNode?.children || []].indexOf(el));
    return el ? p : null;
  };
  const follow3 = (p) => p.reduce((e, i2) => e?.children[i2], root3);
  const middle = (r) => [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
  function draw() {
    let rects = now2 ? now2.els.filter((e) => e.isConnected).map((e) => e.getBoundingClientRect()) : [];
    if (rects.length > 1) {
      const all3 = { left: Math.min(...rects.map((r) => r.left)), top: Math.min(...rects.map((r) => r.top)), right: Math.max(...rects.map((r) => r.right)), bottom: Math.max(...rects.map((r) => r.bottom)) };
      const near2 = [...now2.els[0].parentNode.children].filter((e) => !now2.els.includes(e) && now2.els.some((m) => m.localName === e.localName));
      if (!near2.some((e) => {
        const [x, y] = middle(e.getBoundingClientRect());
        return x > all3.left && x < all3.right && y > all3.top && y < all3.bottom;
      })) rects = [all3];
    }
    while (boxes.length > rects.length) boxes.pop().remove();
    rects.forEach((r, i2) => {
      let b = boxes[i2];
      if (!b) {
        b = boxes[i2] = doc.createElement("div");
        b.setAttribute("data-backwrite", "selected");
        doc.documentElement.append(b);
      }
      const m = 6;
      b.style.cssText = `position:fixed;pointer-events:none;z-index:2147483645;box-sizing:border-box;border-radius:6px;border:2.5px ${now2.item ? "solid" : "dashed"} ${color};background:color-mix(in srgb, ${color} 9%, transparent);opacity:${now2.quiet ? 0.45 : 1};left:${r.left - m}px;top:${r.top - m}px;width:${r.right - r.left + 2 * m}px;height:${r.bottom - r.top + 2 * m}px`;
    });
  }
  function tell2() {
    const i2 = now2?.item;
    opts.onSelect?.(now2 && { ok: !!i2, typing: !!now2.quiet, label: i2?.label, line: i2?.line, start: i2?.start, end: i2?.end, text: i2?.text, reason: now2.reason });
  }
  function set(next3) {
    if (!next3 && !now2) return;
    now2 = next3;
    draw();
    tell2();
  }
  const clear = () => set(null);
  function select(el, quiet) {
    if (!el || !root3.contains(el) || el === root3) {
      clear();
      return null;
    }
    const p = program(), item = p.item(el);
    if (item.ok) set({ el, path: path(el), els: item.els, item, quiet });
    else if (!quiet && [...p.outputs.values()].some((o) => o.el === el && o.kind !== "text")) set({ el, path: path(el), els: [el], item: null, reason: item.reason });
    else clear();
    return now2 && now2.item;
  }
  function refresh() {
    if (!now2 || now2.el.isConnected) return;
    const el = follow3(now2.path), q = now2.quiet;
    now2 = null;
    if (el) select(el, q);
    if (!now2) {
      draw();
      tell2();
    }
  }
  function act(kind) {
    if (!now2 || busy()) return null;
    const from2 = program().source, r = now2.item ? program()[kind](now2.item) : { ok: false, reason: now2.reason };
    if (r.ok) set(null);
    finish(r, { from: from2, structure: r.structure, also: r.also || 0, changes: [] });
    if (r.ok && kind === "duplicate" && r.at) select(follow3(r.at));
    return r;
  }
  function next2(step2 = 1) {
    refresh();
    const all3 = [...root3.querySelectorAll("*")], mine = now2 ? now2.els : [];
    const inMine = (e) => mine.some((m) => m === e || m.contains(e) || e.contains(m));
    let i2 = now2 ? step2 > 0 ? Math.max(...mine.map((m) => all3.indexOf(m))) : Math.min(...mine.map((m) => all3.indexOf(m))) : step2 > 0 ? -1 : all3.length;
    for (let n = 0; n < 400; n++) {
      i2 += step2;
      if (i2 < 0 || i2 >= all3.length) break;
      if (inMine(all3[i2])) continue;
      const item = program().item(all3[i2]);
      if (item.ok && !item.els.some((e) => mine.includes(e))) {
        set({ el: all3[i2], path: path(all3[i2]), els: item.els, item });
        item.els[0]?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        draw();
        return item;
      }
    }
    if (!now2) opts.onSelect?.({ ok: false, reason: "There are no rows from a list on this page." });
    return now2 && now2.item;
  }
  const ours = (e) => e.target.closest?.("[data-backwrite]");
  function down(e) {
    if (e.button || ours(e)) return;
    press = { x: e.clientX, y: e.clientY, el: e.target };
    clear();
  }
  function up(e) {
    const p = press;
    press = null;
    if (!p || e.type !== "pointerup" || Math.hypot(e.clientX - p.x, e.clientY - p.y) >= 4) return;
    const el = p.el.isConnected ? p.el : doc.elementFromPoint(p.x, p.y);
    if (typing()) select(el, true);
    else {
      select(el);
      if (now2) win.focus();
    }
  }
  const field = (el) => el && (/^(input|textarea|select)$/i.test(el.localName) || el.isContentEditable);
  function key(e) {
    if (typing()) {
      if (now2 && e.target === typing()) {
        if (e.key === "Enter") clear();
        if (e.key === "Escape") set({ ...now2, quiet: false });
      }
      return;
    }
    if (!now2 || now2.quiet || field(e.target)) return;
    const mod = e.ctrlKey || e.metaKey, plain2 = !mod && !e.altKey;
    const go = plain2 && e.key === "Escape" ? clear : plain2 && (e.key === "Delete" || e.key === "Backspace") ? () => act("remove") : mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "d" ? () => act("duplicate") : plain2 && /^Arrow(Right|Down)$/.test(e.key) ? () => next2(1) : plain2 && /^Arrow(Left|Up)$/.test(e.key) ? () => next2(-1) : null;
    if (!go) return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.repeat || /^Arrow/.test(e.key)) go();
  }
  const on = [[doc, "pointerdown", down], [doc, "pointerup", up], [doc, "pointercancel", up], [doc, "keydown", key], [doc, "scroll", draw], [win, "resize", draw]];
  for (const [t, k, f] of on) t.addEventListener(k, f, true);
  return { select, next: next2, clear, refresh, remove: () => act("remove"), duplicate: () => act("duplicate"), destroy() {
    clear();
    for (const [t, k, f] of on) t.removeEventListener(k, f, true);
  } };
}

// src/saved.js
var NAMES3 = ["localStorage", "sessionStorage"];
var REACHED = /\.\s*(local|session)Storage\b|\[\s*['"`](local|session)Storage/;
function storage(entries = []) {
  const m = new Map(entries), text = (x) => String(u(x));
  const api = { getItem: (k) => m.get(text(k)) ?? null, setItem: (k, v) => {
    m.set(text(k), text(v));
  }, removeItem: (k) => {
    m.delete(text(k));
  }, clear: () => m.clear(), key: (i2) => [...m.keys()][u(i2)] ?? null };
  const own4 = (k) => typeof k === "string" && !(k in api) && k !== "length";
  return new Proxy(Object.create({}, Object.fromEntries(Object.entries(api).map(([k, value]) => [k, { value, writable: true, configurable: true }]))), {
    get: (t, k) => k === "length" ? m.size : own4(k) && m.has(k) ? m.get(k) : Reflect.get(t, k),
    set: (t, k, v) => own4(k) ? (m.set(k, text(v)), true) : Reflect.set(t, k, v),
    has: (t, k) => own4(k) && m.has(k) || k === "length" || Reflect.has(t, k),
    deleteProperty: (t, k) => own4(k) ? (m.delete(k), true) : Reflect.deleteProperty(t, k),
    ownKeys: () => [...m.keys()],
    getOwnPropertyDescriptor: (t, k) => own4(k) && m.has(k) ? { value: m.get(k), writable: true, enumerable: true, configurable: true } : void 0
  });
}
var read2 = (s) => {
  const m = /* @__PURE__ */ new Map();
  for (let i2 = 0; i2 < s.length; i2++) {
    const k = s.key(i2);
    m.set(k, s.getItem(k));
  }
  return m;
};
function savedData(win) {
  const all3 = NAMES3.map((name) => {
    try {
      const s = win[name];
      return s && typeof s.key === "function" ? { name, s, before: /* @__PURE__ */ new Map(), after: null } : null;
    } catch {
      return null;
    }
  }).filter(Boolean);
  let on = false;
  const each = (f) => {
    for (const x of all3) try {
      f(x);
    } catch {
    }
  };
  return {
    /** Before a run: take back what the last one saved by itself. */
    rewind: (source2) => each((x) => {
      if (!(on = /Storage\b/.test(source2)) && !x.after) return;
      const now2 = read2(x.s);
      if (x.after) for (const k of /* @__PURE__ */ new Set([...x.before.keys(), ...x.after.keys()])) {
        const was = x.before.get(k), left2 = x.after.get(k);
        if (left2 !== was && now2.get(k) === left2) was === void 0 ? x.s.removeItem(k) : x.s.setItem(k, was);
      }
      x.before = read2(x.s);
      x.after = null;
    }),
    /** After a run: remember what it saved. */
    note: () => on && each((x) => {
      x.after = read2(x.s);
    }),
    /** Was anything there before the last run? */
    get held() {
      return all3.some((x) => x.before.size > 0);
    },
    /** Stand-ins holding what was saved before the last run, or nothing. */
    copies: (empty3) => Object.fromEntries(all3.map((x) => [x.name, storage(empty3 ? [] : x.before)]))
  };
}

// src/live.js
var SVG = "http://www.w3.org/2000/svg";
var MEASURES = /getBoundingClientRect|getComputedStyle|(client|offset|scroll)(Width|Height|Left|Top)|innerWidth|innerHeight|getBBox|measureText/;
var GEOMETRY = /^([xy][12]?|c[xy]|r[xy]?|width|height|left|top|right|bottom|transform)$/;
var OUTSIDE = /indexedDB|\.cookie|\b(window|self|globalThis|parent|top|frames|defaultView)\s*(\?\.|\.|\[)\s*['"`]?document/;
function numberIn(n) {
  if (!(n instanceof N)) return null;
  if (typeof n.v === "number") return { num: n, unit: "" };
  const parts = flat(n), nums = parts.filter((p) => p.t === "fmt");
  const rest2 = parts.filter((p) => p.t !== "fmt").map((p) => p.v).join("").trim();
  if (nums.length === 1 && !/\d/.test(rest2)) return { num: nums[0].num, unit: rest2 };
  if (!nums.length && /^-?[\d.]+[a-z%]*$/i.test(n.v.trim())) return { num: parseNode(n, parseFloat), unit: n.v.trim().replace(/^[-\d.]+/, "") };
  return null;
}
function translateIn(n) {
  if (!(n instanceof N) || !/^\s*translate(3d)?\(/.test(n.v) || /\).*\(/.test(n.v)) return null;
  const nums = flat(n).filter((p) => p.t === "fmt").map((p) => p.num);
  return nums.length === 2 ? nums : null;
}
function live(source2, opts = {}) {
  const win = opts.window || window, doc = win.document, root3 = opts.root || doc.body;
  const first = root3.innerHTML, headCount = doc.head.childNodes.length, bodyAttrs = [...doc.body.attributes].map((a) => [a.name, a.value]);
  const saved = savedData(win);
  let was = null;
  let lastHover = null, program = null, drag = null, offer = null, refused = null, box, input = null, dead = false, busy = null;
  const ids = (d) => Object.fromEntries([...d.querySelectorAll("[id]")].filter((e) => /^[a-zA-Z_$][\w$]*$/.test(e.id)).map((e) => [e.id, e]));
  const runOpts = {
    window: win,
    root: root3,
    choose: opts.choose,
    locked: opts.locked,
    maxLoops: opts.maxLoops,
    console: opts.console,
    reset(source3) {
      saved.rewind(source3);
      root3.innerHTML = first;
      while (doc.head.childNodes.length > headCount) doc.head.lastChild.remove();
      for (const a of [...doc.body.attributes]) doc.body.removeAttribute(a.name);
      for (const [k, v] of bodyAttrs) doc.body.setAttribute(k, v);
    },
    page: () => first,
    ran: saved.note,
    held: () => saved.held,
    html: () => root3.innerHTML,
    skipCheck: (s) => MEASURES.test(s) || REACHED.test(s),
    noExplain: (s) => OUTSIDE.test(s) || REACHED.test(s),
    plainGlobals(empty3) {
      const d = doc.implementation.createHTMLDocument("");
      let r = d.body;
      if (root3 !== doc.body) {
        r = d.createElement(root3.tagName);
        for (const a of root3.attributes) r.setAttribute(a.name, a.value);
        d.body.append(r);
      }
      r.innerHTML = first;
      writes(d, r);
      return { document: d, ...ids(d), ...saved.copies(empty3), __html: () => r.innerHTML };
    }
  };
  const giveUp = () => {
    if (busy) {
      busy.stopped = true;
      busy.now?.dispose();
      busy = null;
    }
  };
  const start = (src) => {
    giveUp();
    program?.dispose();
    program = (opts.run || run)(src, runOpts);
    offer = refused = null;
    hide();
    return program;
  };
  const outs = () => [...program.outputs.values()].filter((o) => o.el && o.node && o.el.isConnected);
  const rectOf = (o) => {
    if (o.el.nodeType === 1) return o.el.getBoundingClientRect();
    const r = doc.createRange();
    r.selectNodeContents(o.el);
    return r.getBoundingClientRect();
  };
  const edges = (r) => ({ top: r.top, bottom: r.bottom });
  const inside5 = (r, x, y, m = 2) => x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;
  const blind = () => [...program.blind.values()].filter((o) => o.el?.isConnected);
  function textAt(el, x, y, from2 = outs()) {
    const c = from2.filter((o) => o.kind === "text" && (o.el === el || o.el.parentNode === el));
    return c.find((o) => inside5(rectOf(o), x, y)) || (c.length === 1 && inside5({ ...edges(rectOf(c[0])), left: -1e9, right: 1e9 }, x, y) && !outs().some((o) => o.el === el && o.kind !== "text") ? c[0] : null);
  }
  const tip = (el, i2) => {
    const m = el.getScreenCTM?.(), x = el["x" + i2]?.baseVal.value, y = el["y" + i2]?.baseVal.value;
    return m && x !== void 0 ? { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f } : null;
  };
  const middle = (r) => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });
  function handles(el, x, y, from2 = outs()) {
    const mine = from2.filter((o) => o.el === el && (o.kind === "attr" || o.kind === "style"));
    if (!mine.length) return [];
    const list2 = [], svg = el.namespaceURI === SVG && el.localName !== "svg";
    const get = (name, kind) => mine.filter((o) => o.name === name && o.kind === kind).pop();
    const latest = (p, key) => (p.outputs.get(key) || p.blind.get(key))?.node;
    if (svg) {
      const key = mine[0].key;
      const m = el.parentNode.getScreenCTM?.() || { a: 1, b: 0, c: 0, d: 1 }, det = m.a * m.d - m.b * m.c || 1;
      const toLocal = (dx, dy) => ({ x: (m.d * dx - m.c * dy) / det, y: (m.a * dy - m.b * dx) / det });
      const px = Math.sqrt(Math.abs(det)) || 1;
      const attr = (name) => {
        const o = get(name, "attr") || get(name, "style");
        if (o) return (p) => numberIn(latest(p, o.key))?.num;
        const v = parseFloat(el.getAttribute(name));
        return () => Number.isFinite(v) ? v : 0;
      };
      const has = (n) => !!(get(n, "attr") || get(n, "style"));
      const add = (axis, build, far, edge) => list2.push({ key, axis, build, far, sign: 1, toLocal, tol: 0.5 / px, edge: edge || (axis === "x" ? "left" : "top") });
      const pair = (n, a, b) => {
        if (has(a) || has(b)) {
          const A = attr(a), B = attr(b);
          add(n, (p) => {
            const x2 = A(p), y2 = B(p);
            return x2 === void 0 || y2 === void 0 ? void 0 : op("+", x2, y2);
          }, true, n === "x" ? "right" : "bottom");
        }
      };
      const tag = el.localName;
      if (tag === "circle" || tag === "ellipse") {
        if (has("cx")) add("x", attr("cx"));
        if (has("cy")) add("y", attr("cy"));
        list2.forEach((h) => {
          h.edge = h.axis === "x" ? "midX" : "midY";
        });
      } else if (tag === "line") {
        for (const i2 of [2, 1]) {
          const at2 = tip(el, i2), end = (axis) => {
            const h = list2[list2.length - 1];
            h.edge = null;
            h.end = i2;
            h.at = at2?.[axis];
          };
          if (has("x" + i2)) {
            add("x", attr("x" + i2));
            end("x");
          }
          if (has("y" + i2)) {
            add("y", attr("y" + i2));
            end("y");
          }
        }
      } else {
        if (has("y")) add("y", attr("y"));
        if (has("x")) add("x", attr("x"));
        if (tag !== "text") {
          pair("y", "y", "height");
          pair("x", "x", "width");
        }
        const b = el.getBoundingClientRect();
        list2.forEach((h) => {
          h.near = h.axis === "x" ? x - b.left < b.right - x ? "left" : "right" : y - b.top < b.bottom - y ? "top" : "bottom";
        });
      }
      const t2 = get("transform", "attr") || get("transform", "style");
      if (t2 && translateIn(t2.node)) {
        add("x", (p) => translateIn(latest(p, t2.key))?.[0]);
        add("y", (p) => translateIn(latest(p, t2.key))?.[1]);
      }
      return list2;
    }
    const local2 = (dx, dy) => ({ x: dx, y: dy });
    const still = () => {
      for (const a of el.getAnimations?.() || []) try {
        a.finish();
      } catch {
      }
      return el.getBoundingClientRect();
    };
    const slopes = (o, n) => {
      const st = el.style, v = n.num.v, step2 = n.unit && n.unit !== "px" ? Math.abs(v) * 0.1 || 1 : 8, css = el.getAttribute("style"), attr = el.getAttribute(o.name);
      let moved = null;
      for (const d of [step2, -step2]) {
        st.setProperty("transition", "none", "important");
        st.setProperty("animation", "none", "important");
        const a = el.getBoundingClientRect(), to = v + d + (n.unit || "");
        if (o.kind === "style") st.setProperty(o.name, to, "important");
        else el.setAttribute(o.name, to);
        const b = el.getBoundingClientRect();
        if (o.kind === "attr") el.setAttribute(o.name, attr);
        else st.setProperty(o.name, v + (n.unit || ""), "important");
        el.getBoundingClientRect();
        el.setAttribute("style", css || "");
        if (css === null) el.removeAttribute("style");
        moved = { left: (b.left - a.left) / d, right: (b.right - a.right) / d, top: (b.top - a.top) / d, bottom: (b.bottom - a.bottom) / d };
        if (Object.values(moved).some(Math.abs)) break;
      }
      return moved;
    };
    const r = still(), found = [];
    for (const [name, axis, size2] of [["height", "y", true], ["width", "x", true], ["left", "x"], ["top", "y"], ["right", "x"], ["bottom", "y"]]) {
      const o = get(name, "style") || size2 && get(name, "attr");
      if (!o) continue;
      const n = numberIn(o.node);
      if (!n || typeof n.num.v !== "number") continue;
      const m = slopes(o, n), at2 = axis === "x" ? x : y, pair = axis === "x" ? ["left", "right"] : ["top", "bottom"];
      const top = Math.max(...pair.map((e) => Math.abs(m[e])));
      const edge = pair.sort((a, b) => Math.abs(at2 - r[a]) - Math.abs(at2 - r[b])).find((e) => Math.abs(m[e]) > top * 0.3);
      if (!edge || top < 1e-4) continue;
      found.push({ axis, size: size2, edge, near: pair[0], sign: 1 / m[edge], tol: 0.5 / Math.abs(m[edge]), key: o.key, build: (p) => numberIn(latest(p, o.key))?.num, toLocal: local2 });
    }
    const t = get("transform", "style");
    if (t && translateIn(t.node)) for (const [i2, axis] of ["x", "y"].entries()) found.push({ axis, edge: axis === "x" ? "left" : "top", sign: 1, tol: 0.5, key: t.key, build: (p) => translateIn(latest(p, t.key))?.[i2], toLocal: local2 });
    const near2 = (h) => Math.abs((h.axis === "x" ? x : y) - r[h.edge]) <= 7;
    const resize = found.filter((h) => h.size && near2(h) && found.some((o) => o.axis === h.axis && !o.size));
    if (resize.length) return resize;
    list2.push(...found.filter((h) => !h.size || !found.some((o) => o.axis === h.axis && !o.size)));
    return list2;
  }
  function grips(el, x, y) {
    const best = {}, r = el.getBoundingClientRect();
    for (const h of handles(el, x, y)) {
      const n = h.build(program);
      if (!(n instanceof N) || typeof n.v !== "number") continue;
      const tol = h.tol;
      for (const d of [6, -6]) {
        const target = n.v + d * tol * 2;
        const c = program.solve([{ num: n, target, accept: (x2) => Math.abs(x2 - target) <= tol }], n).list.filter((c2) => c2.leaf).sort((a, b) => a.score - rough(a) - b.score + rough(b))[0];
        if (!c || c.score >= 6.5 || fakes(c, n)) continue;
        const reach = h.edge && r[h.edge] !== void 0 || h.at !== void 0 ? 0.8 * Math.abs((h.axis === "x" ? x : y) - (h.at ?? r[h.edge])) / Math.max(h.axis === "x" ? r.width : r.height, 1) : 0, cost = c.score - rough(c) + reach;
        if (!best[h.axis] || cost < best[h.axis].cost - 1e-9) best[h.axis] = { ...h, cost, node: n, v0: n.v, leaf: c.leaf, lit: c.lit, score: c.score, clear: !h.far && c.role !== "formula" && c.role !== "seed" };
      }
    }
    return best;
  }
  function stuckAt(el, x, y) {
    const all3 = [...outs(), ...blind()];
    for (let e = el, i2 = 0; e && e.nodeType === 1 && e !== root3 && i2 < 6; e = e.parentNode, i2++) {
      const hs = all3.some((o) => o.el === e && o.kind !== "text") ? handles(e, x, y, all3) : [];
      if (hs.length) return hs;
    }
    return null;
  }
  function explain(because) {
    if (because) opts.onEdit?.({ ok: false, ...because, source: program.source, changes: [], choices: [], also: 0, commit: true });
  }
  function shapeAt(el, x, y) {
    for (let e = el, i2 = 0; e && e.nodeType === 1 && e !== root3 && i2 < 6; e = e.parentNode, i2++) {
      if (outs().some((o) => o.el === e && o.kind !== "text")) {
        const g = grips(e, x, y);
        if (g.x || g.y) return { el: e, g, r: e.getBoundingClientRect() };
      }
    }
    return null;
  }
  function layer() {
    if (box) return box;
    box = doc.createElement("div");
    box.setAttribute("data-backwrite", "");
    box.style.cssText = "position:fixed;pointer-events:none;z-index:2147483646;border:1.5px solid " + (opts.color || "#e8590c") + ";border-radius:4px;display:none;box-sizing:border-box";
    doc.documentElement.append(box);
    return box;
  }
  function outline(r) {
    const b = layer(), m = 3;
    b.style.display = "block";
    b.style.left = r.left - m + "px";
    b.style.top = r.top - m + "px";
    b.style.width = r.width + 2 * m + "px";
    b.style.height = r.height + 2 * m + "px";
  }
  function hide() {
    if (box) box.style.display = "none";
  }
  const range = (lit) => ({ start: lit.start, end: lit.end, label: lit.label });
  const brief = (c, src = program.source) => ({ label: c.label, before: c.before, after: c.text ?? c.after, from: c.from, to: c.to, line: src.slice(0, c.start).split("\n").length, ...c.reads !== void 0 && { reads: c.reads } });
  function finish(r, info) {
    if (r.program) program = r.program;
    refused = !r.ok && !r.ask && r.choices?.length ? info : null;
    hide();
    lastHover = null;
    picker2?.refresh();
    opts.onEdit?.({ ok: r.ok, unchanged: !!r.unchanged, ask: !!r.ask, reason: r.reason, where: r.where, kind: r.kind, source: program.source, changes: r.change ? [r.change, ...r.change.more || []] : [], choices: (r.choices || []).map((c) => brief(c)), chosen: r.chosen, close: r.close, also: (r.also || []).length, gone: (r.also || []).filter?.((a) => a.from === void 0 || a.to === void 0).length || 0, note: r.note || "", moved: !!r.moved, settled: r.settled, commit: true, ...info });
    return r;
  }
  function edit(key, value, o) {
    if (busy) {
      const mine = busy;
      return mine.done.then(() => mine.stopped ? null : edit(key, value, o));
    }
    hide();
    offer = refused = null;
    const from2 = program.source;
    if (!program.find(key)) {
      const el = o?.el, now2 = el && outs().find((q) => q.el === el && q.kind === "text");
      if (!now2 && program.late) return later(key, value, o, from2);
      if (!now2) return finish({ ok: false, kind: "moving", reason: "This keeps changing on its own, so there is no settled value to edit.", source: from2, program }, { key, value, from: from2 });
      key = now2.key;
    }
    if (program.late) return later(key, value, o, from2);
    return finish(program.edit(key, value, o), { key, value, from: from2 });
  }
  function later(key, value, o, from2) {
    const mine = busy = { stopped: false };
    return mine.done = program.editLater(key, value, { pick: o?.pick, was: o?.was, out: o?.out, signal: mine }).catch((e) => {
      opts.onError?.(e);
      return { ok: false, kind: "unsafe", reason: "This edit could not be checked, so nothing was changed.", source: from2, program: mine.stopped ? program : program.rerun(from2) };
    }).then((r) => {
      if (mine.stopped) return null;
      busy = null;
      return finish(r, { key: r.asked ?? key, value, from: from2 });
    });
  }
  function openText(o) {
    const r = rectOf(o), host = o.el.nodeType === 1 ? o.el : o.el.parentNode, cs = win.getComputedStyle(host), text = String(u(o.node));
    const lead = text.match(/^\s*/)[0], tail = text.trim() ? text.match(/\s*$/)[0] : "", shown3 = text.trim();
    input = doc.createElement("input");
    input.setAttribute("data-backwrite", "");
    input.setAttribute("aria-label", "Edit this output");
    input.value = shown3;
    const size2 = parseFloat(cs.fontSize) * (host.namespaceURI === SVG ? host.getScreenCTM?.()?.d || 1 : 1), left2 = r.left - 7;
    input.style.cssText = `position:fixed;z-index:2147483647;box-sizing:border-box;left:${left2}px;top:${r.top - 4}px;height:${r.height + 8}px;width:${Math.min(Math.max(r.width + 40, 70), Math.max(win.innerWidth - left2 - 4, 70))}px;font:${cs.fontStyle} ${cs.fontWeight} ${size2}px ${cs.fontFamily};letter-spacing:${cs.letterSpacing};color:#111;background:#fff;border:2px solid ${opts.color || "#e8590c"};border-radius:5px;padding:0 5px;outline:none;margin:0`;
    doc.documentElement.append(input);
    input.focus();
    const m = shown3.match(/-?\d[\d,. ]*\d|\d/);
    if (m) input.setSelectionRange(m.index, m.index + m[0].length);
    else input.select();
    let done = false;
    const close = (save) => {
      if (done) return;
      done = true;
      const v = input.value;
      input.remove();
      input = null;
      if (save && v !== shown3) edit(o.key, lead + v + tail, { el: o.el, was: text, out: o });
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") close(true);
      if (e.key === "Escape") close(false);
    });
    input.addEventListener("blur", () => close(true));
    hide();
  }
  function given2(e) {
    if (e.target.closest?.("a,button,input,select,textarea,label,summary,option,[onclick],[role=button],[tabindex],[contenteditable]") || win.getComputedStyle(e.target).cursor === "pointer") return false;
    const t = [...e.target.childNodes].find((n) => n.nodeType === 3 && n.data.trim() && inside5(rectOf({ el: n }), e.clientX, e.clientY));
    if (!t) return false;
    if (was === null) {
      const d = doc.implementation.createHTMLDocument("");
      d.body.innerHTML = first;
      was = d.body.textContent;
    }
    return was.includes(t.data.trim());
  }
  const ours = (e) => e.target.closest?.("[data-backwrite]");
  function down(e) {
    if (e.button || dead || ours(e)) return;
    if (input) input.blur();
    if (busy) return;
    const text = textAt(e.target, e.clientX, e.clientY), shape = shapeAt(e.target, e.clientX, e.clientY);
    if (!text && !shape) {
      const flat2 = textAt(e.target, e.clientX, e.clientY, blind()), hs = stuckAt(e.target, e.clientX, e.clientY);
      if (flat2 || hs) drag = { x: e.clientX, y: e.clientY, flat: flat2, hs };
      else if (e.isTrusted !== false && given2(e)) drag = { x: e.clientX, y: e.clientY, html: true };
      return;
    }
    drag = { x: e.clientX, y: e.clientY, text, shape, base: program, on: null, from: program.source, id: e.pointerId };
    if (shape) {
      e.preventDefault();
      try {
        doc.documentElement.setPointerCapture(e.pointerId);
      } catch {
      }
    }
  }
  function move(e) {
    if (busy) return;
    if (!drag || drag.flat || drag.hs || drag.html) return hover(e);
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) {
      if (Math.hypot(dx, dy) < 4 || !drag.shape) return;
      const { x, y } = drag.shape.g, [ax, ay] = [Math.abs(dx), Math.abs(dy)], main = ax > ay ? x : y, other = ax > ay ? y : x;
      if (x?.clear && y?.clear) drag.on = [x, y];
      else if (main && (main.clear || !other?.clear)) drag.on = [main];
      else if (Math.max(ax, ay) < 10) return;
      else drag.on = [main && Math.max(ax, ay) > 2 * Math.min(ax, ay) ? main : other];
      if (drag.on.length === 2 && drag.on[0].lit.id === drag.on[1].lit.id && drag.on[0].leaf === drag.on[1].leaf) drag.on = [Math.abs(dx) > Math.abs(dy) ? x : y];
    }
    e.preventDefault();
    hide();
    drag.next = [dx, dy];
    if (drag.late = drag.on.some((h) => program.find(h.key)?.late)) return;
    if (!drag.frame) drag.frame = win.requestAnimationFrame(() => {
      if (drag) {
        drag.frame = 0;
        pull(...drag.next);
      }
    });
  }
  const spot3 = (r, edge) => edge === "midX" ? (r.left + r.right) / 2 : edge === "midY" ? (r.top + r.bottom) / 2 : r[edge];
  function lag(h, dx, dy) {
    const el = program.outputs.get(h.key)?.el;
    if (h.end && h.at !== void 0 && el?.isConnected) {
      const now2 = tip(el, h.end);
      return now2 ? h.at + (h.axis === "x" ? dx : dy) - now2[h.axis] : 0;
    }
    if (!h.edge || !el?.isConnected) return 0;
    for (const a of el.getAnimations?.() || []) try {
      a.finish();
    } catch {
    }
    return spot3(drag.shape.r, h.edge) + (h.axis === "x" ? dx : dy) - spot3(el.getBoundingClientRect(), h.edge);
  }
  function swung(h, d) {
    const el = program.outputs.get(h.key)?.el;
    if (!el?.isConnected || drag.on.length > 1) return false;
    const was2 = middle(drag.shape.r), now2 = middle(el.getBoundingClientRect()), k = h.axis === "x" ? "y" : "x";
    return Math.abs(now2[k] - was2[k]) > Math.max(20, 1.5 * Math.abs(d));
  }
  function pull(dx, dy, tries = 0) {
    const { base, on: on2 } = drag;
    if (!tries) on2.forEach((h) => {
      h.more = 0;
    });
    const goals = on2.map((h) => {
      const t = h.v0 + h.sign * h.toLocal(dx + (h.axis === "x" ? h.more : 0), dy + (h.axis === "y" ? h.more : 0))[h.axis];
      return { h, leaf: h.leaf, target: h.size ? Math.max(t, 0) : t };
    });
    drag.stuck = false;
    const cant = goals.find(({ h, leaf, target }) => Math.abs(target - h.v0) >= 1e-9 && solveLeaf(h.node, leaf, target, (v) => Math.abs(v - target) <= h.tol) === null);
    const src = aim(base, goals);
    if (cant && src === base.source) {
      drag.stuck = cant;
      return;
    }
    if (src === program.source) return;
    const keep = program;
    let p;
    try {
      p = program.rerun(src);
    } catch (e) {
      opts.onError?.(e);
      return;
    }
    offer = null;
    p = settle2(p, goals);
    if (!p) {
      program = keep.rerun(keep.source);
      drag.stuck = goals.find((g) => g.leaf.t === "lit") || goals[0];
      return;
    }
    program = p;
    drag.moved = true;
    drag.stuck = false;
    drag.goals = goals;
    for (const { h, target } of goals) {
      const el = h.near && h.near !== h.edge && program.outputs.get(h.key)?.el;
      if (!el?.isConnected) continue;
      const went = spot3(el.getBoundingClientRect(), h.near) - spot3(drag.shape.r, h.near);
      if (Math.abs(went) > 2 && Math.abs(target - h.v0) > 1e-9) {
        h.edge = h.near;
        h.tol = 0.5 * Math.abs((target - h.v0) / went);
        h.sign = (target - h.v0) / h.toLocal(h.axis === "x" ? went : 0, h.axis === "y" ? went : 0)[h.axis];
        return pull(dx, dy);
      }
    }
    const off2 = on2.map((h) => h.size && goals.find((g) => g.h === h).target === 0 ? 0 : lag(h, dx, dy)), swing = on2.some((h) => swung(h, h.axis === "x" ? dx : dy)), far = swing || off2.some((d) => Math.abs(d) > 2);
    drag.off = far;
    const left2 = Math.max(...off2.map(Math.abs)), better = !tries || left2 < drag.left - 0.5;
    drag.left = left2;
    if (far && !swing && better && tries < 5) {
      on2.forEach((h, i2) => {
        const want = h.axis === "x" ? dx : dy, asked = want + h.more, went = want - off2[i2], gain = asked / went;
        h.more = Math.abs(went) > 1 && gain > 0.05 && gain < 50 ? want * gain - want : h.more + off2[i2];
      });
      return pull(dx, dy, tries + 1);
    }
    report(false);
  }
  function aim(base, goals) {
    let edits = [];
    for (const { h, leaf, target } of goals) {
      if (Math.abs(target - h.v0) < 1e-9) continue;
      const x = solveLeaf(h.node, leaf, target, (v) => Math.abs(v - target) <= h.tol);
      if (x === null) continue;
      const e = x === leaf.v ? null : editFor(leaf, x, base.lits);
      if (e) edits.push(e);
    }
    if (edits.length === 2 && edits[0].lit === edits[1].lit) edits = mergeText(edits);
    let src = base.source;
    for (const e of [...edits].sort((a, b) => b.start - a.start)) src = splice(src, e);
    return src;
  }
  const missed = (p, { h, target }) => {
    const v = u(h.build(p));
    return !(Math.abs(v - target) <= h.tol * 1.5);
  };
  function settle2(p, goals) {
    for (let i2 = 0; i2 < 4 && !p.error; i2++) {
      const off2 = goals.find((g) => g.leaf.t === "lit" && missed(p, g));
      if (!off2) break;
      const n = off2.h.build(p), leaf = n instanceof N && leaves(n).find((l) => l.t === "lit" && l.id === off2.leaf.id);
      const x = leaf && solveLeaf(n, leaf, off2.target, (v) => Math.abs(v - off2.target) <= off2.h.tol);
      const e = x != null && x !== false && editFor(leaf, x, p.lits);
      if (!e) {
        p.dispose();
        return null;
      }
      p = p.rerun(splice(p.source, e));
    }
    if (p.error) {
      p.dispose();
      return null;
    }
    return p;
  }
  function mergeText([a, b]) {
    const base = a.lit.raw, d = (x, y) => {
      let s = 0;
      while (x[s] === y[s] && s < x.length) s++;
      let e = 0;
      while (e < x.length - s && e < y.length - s && x[x.length - 1 - e] === y[y.length - 1 - e]) e++;
      return [s, x.length - e, y.slice(s, y.length - e)];
    };
    const [p, q] = [d(base, a.text), d(base, b.text)].sort((m, n) => n[0] - m[0]);
    let t = base;
    for (const [s, e, m] of [p, q]) t = t.slice(0, s) + m + t.slice(e);
    return [{ ...a, text: t }];
  }
  function report(commit, extra2) {
    tell2(drag.on.map((h) => h.lit), { commit, from: drag.from, stuck: !!drag.stuck, ...extra2 });
  }
  function tell2(lits, info) {
    const changes = [...new Map(lits.map((l) => [l.id, l])).values()].map((l) => {
      const now2 = program.lits[l.id];
      return { id: l.id, label: l.label, start: now2.start, end: now2.end, before: l.raw, after: now2.raw };
    }).filter((c) => c.before !== c.after);
    opts.onEdit?.({ ok: true, source: program.source, changes, choices: [], also: 0, drag: true, ...info });
  }
  function rivals({ h, leaf, target }, { base, shape }, max) {
    const all3 = base.solve([{ num: h.node, target, accept: (x) => Math.abs(x - target) <= h.tol }], h.node).list;
    const used = all3.find((c) => c.leaf === leaf || leaf.t === "lit" && c.leaf.t === "lit" && c.leaf.id === leaf.id);
    if (!used) return [];
    const parts = [...base.outputs.values()].filter((o) => o.el === shape.el && o.node && GEOMETRY.test(o.name)).flatMap((o) => translateIn(o.node) || numberIn(o.node)?.num || []);
    const cost = (c) => c.score - spread(c), small = (c) => (!c.label || c.label.endsWith("]")) && c.role !== "formula" && Number.isInteger(c.from) && Math.abs(c.from) < 10;
    const bare2 = (c) => c.role === "formula";
    const good = all3.filter((c) => c !== used && cost(c) < (bare2(c) ? 6 : 5) && !(small(c) && !Number.isInteger(c.to)) && parts.every((n) => Math.abs(replay(n, c.leaf, c.to) - replay(n, used.leaf, used.to)) <= h.tol * 3));
    const best = [...good.filter((c) => !bare2(c)), ...good.filter((c) => bare2(c) && cost(c) < 5)];
    return [used, ...(best.length ? best : good).slice(0, max)];
  }
  function present(asking) {
    const two2 = offer.sides.filter((s) => s.c).length > 1, open2 = asking ? [offer.ask[0]] : offer.sides;
    offer.shown = open2.flatMap((side) => side.list.filter((c) => asking || c !== side.c).map((c) => ({ side, c })));
    const choices = offer.shown.map(({ side, c }) => ({ ...brief(c, offer.base.source), ...two2 && { axis: side.h.axis } }));
    if (asking) opts.onEdit?.({ ok: false, ask: true, reason: "More than one change would work. Pick one.", source: program.source, changes: [], choices, also: 0, commit: false, drag: true, from: offer.base.source });
    else tell2(offer.sides.map((s) => (s.c || s.h).lit), { commit: true, from: offer.base.source, choices, chosen: -1, stuck: offer.stuck, ...offer.stuck && offer.why });
  }
  function dropped(why2) {
    refused = null;
    const max = drag.goals.length > 1 ? 2 : 3;
    const sides = drag.goals.map((g) => {
      const list2 = rivals(g, drag, max);
      return { ...g, list: list2, c: list2[0] };
    });
    offer = { base: drag.base, sides, stuck: !!drag.stuck, why: why2, ask: opts.choose === "ask" ? sides.filter((s) => s.list.length > 1) : [] };
    if (offer.ask.length) program = program.rerun(drag.from);
    present(offer.ask.length > 0);
  }
  function pick(i2) {
    const at2 = offer?.shown[i2];
    if (!at2) return;
    at2.side.c = at2.c;
    if (offer.ask.shift() && offer.ask.length) return present(true);
    offer.stuck = false;
    const goals = offer.sides.map((s) => ({ h: s.h, target: s.target, leaf: s.c?.leaf || s.leaf })), back = program.source;
    let p = null, bad = null;
    if (!offer.sides.some((s) => s.c && opts.locked?.(s.c.lit))) try {
      p = settle2(program.rerun(aim(offer.base, goals)), goals);
    } catch (e) {
      opts.onError?.(e);
    }
    if (!p || goals.some((g) => missed(p, g)) || (bad = p.mismatch())) {
      p?.dispose();
      program = program.rerun(back);
      offer = null;
      opts.onEdit?.({ ok: false, reason: bad ? "Refused: tracing this program changes how it behaves (" + bad + ")." : "That number alone cannot move it there.", source: program.source, changes: [], choices: [], also: 0, commit: true, drag: true });
      return;
    }
    program = p;
    hide();
    present(false);
  }
  function up(e) {
    if (!drag) return;
    if (drag.html) {
      const far = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
      drag = null;
      if (e.type === "pointerup" && far < 4) explain({ kind: "html", reason: "This text is written in the HTML, not in this code, so there is nothing here to change." });
      return;
    }
    if (drag.flat || drag.hs) {
      const { flat: flat2, hs } = drag, dx = e.clientX - drag.x, dy = e.clientY - drag.y, far = Math.hypot(dx, dy);
      drag = null;
      if (e.type !== "pointerup") return;
      if (flat2 && far < 4) return program.late ? void program.whyLater(flat2.key).then((b) => {
        if (!busy && !dead) explain(b || flat2.used && { kind: "late", reason: SAYS.used });
      }) : explain(program.why(flat2.key));
      return hs && far >= 6 && explain(whyStill(hs, dx, dy));
    }
    if (drag.late) {
      drag = null;
      return explain({ kind: "late", reason: "This is drawn after the first run, so it cannot be dragged yet. Its text can still be edited." });
    }
    if (drag.frame) {
      win.cancelAnimationFrame(drag.frame);
      if (e.type === "pointerup") pull(...drag.next);
    }
    const why2 = drag.moved && drag.stuck && stuckWhy(drag), short3 = drag.moved && drag.stuck && !drag.off && why2?.kind !== "limit" && drag.on.some((h) => Math.abs(lag(h, ...drag.next)) > 4);
    if (drag.moved && (drag.off || short3)) {
      program = program.rerun(drag.from);
      opts.onEdit?.({ ok: false, kind: "layout", reason: "The page would not let this shape follow the pointer, so nothing was changed.", ...short3 && why2, source: program.source, changes: [], choices: [], also: 0, commit: true });
    } else if (drag.moved) {
      const bad = program.mismatch();
      if (bad) {
        program = program.rerun(drag.from);
        opts.onEdit?.({ ok: false, reason: "Refused: tracing this program changes how it behaves (" + bad + ").", source: program.source, changes: [], choices: [], also: 0, commit: true });
      } else if (program.source === drag.from) report(false);
      else dropped(why2);
    } else if (drag.on && drag.stuck) explain(stuckWhy(drag) || { kind: "none", reason: "That number alone cannot move it there." });
    else if (drag.on && e.type === "pointerup") {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      const side = Math.abs(dx) > Math.abs(dy);
      if (!drag.shape.g[side ? "x" : "y"]) explain(whyStill(stuckAt(drag.shape.el, drag.x, drag.y) || [], dx, dy) || { kind: "none", reason: side ? "Backwrite found no number in this code that moves it sideways. Try pulling it up or down." : "Backwrite found no number in this code that moves it up or down. Try pulling it sideways." });
    }
    const text = !drag.on && e.type === "pointerup" && drag.text;
    drag = null;
    if (!text) return;
    const now2 = text.el.isConnected ? text : outs().find((o) => o.kind === "text" && o.key === text.key) || textAt(e.target, e.clientX, e.clientY);
    if (now2) openText(now2);
    else explain({ kind: "moving", reason: SAYS.moving });
  }
  function whyStill(hs, dx, dy) {
    const axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y", h = hs.find((h2) => h2.axis === axis);
    return h && program.whyMove(h.build, (v) => v + h.sign * h.toLocal(dx, dy)[axis], h.tol);
  }
  const stuckWhy = ({ stuck: { h, target } }) => program.whyMove(h.build, () => target, h.tol, h.leaf.t === "lit" ? program.lits[h.lit.id] : void 0);
  function hover(e) {
    if (input || ours(e)) return;
    const t = textAt(e.target, e.clientX, e.clientY), s = t ? null : shapeAt(e.target, e.clientX, e.clientY), el = t ? t.el : s?.el || null;
    if (el === lastHover && box?.style.display === "block") return;
    lastHover = el;
    doc.documentElement.style.cursor = t ? "text" : s ? s.g.x && s.g.y && s.g.x.clear && s.g.y.clear ? "move" : s.g.y && (!s.g.x || s.g.y.score <= s.g.x.score) ? "ns-resize" : "ew-resize" : "";
    if (!el) {
      hide();
      opts.onHover?.([]);
      return;
    }
    outline(t ? rectOf(t) : el.getBoundingClientRect());
    const lits = t ? [...allLits(t.node)].map((i2) => program.lits[i2]).filter((l) => l.kind !== "tpl") : [s.g.x, s.g.y].filter((g) => g && g.clear).map((g) => g.lit);
    opts.onHover?.((lits.length ? lits : [s?.g.x || s?.g.y].filter(Boolean).map((g) => g.lit)).map(range));
  }
  const leave = () => {
    if (!drag) {
      hide();
      lastHover = null;
      opts.onHover?.([]);
    }
  };
  const cancelClick = (e) => {
    if (outs().some((o) => o.kind === "text" && o.el.parentNode === e.target) && e.target.closest?.("a, label, summary")) e.preventDefault();
  };
  const on = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up], ["click", cancelClick]];
  start(source2);
  for (const [k, f] of on) doc.addEventListener(k, f, { passive: false, capture: true });
  doc.documentElement.addEventListener("pointerleave", leave);
  const picker2 = selection({ win, doc, root: root3, opts, finish, typing: () => input, busy: () => !!busy, program: () => program });
  return {
    get program() {
      return program;
    },
    get source() {
      return program.source;
    },
    set(src) {
      picker2.clear();
      start(src);
      return program;
    },
    edit,
    pick: (i2) => {
      if (busy) return;
      if (refused) return edit(refused.key, refused.value, { pick: i2 });
      pick(i2);
    },
    select: picker2.select,
    selectNext: picker2.next,
    remove: () => {
      offer = null;
      return picker2.remove();
    },
    duplicate: () => {
      offer = null;
      return picker2.duplicate();
    },
    destroy() {
      dead = true;
      giveUp();
      picker2.destroy();
      program.dispose();
      for (const [k, f] of on) doc.removeEventListener(k, f, { capture: true });
      doc.documentElement.removeEventListener("pointerleave", leave);
      box?.remove();
      input?.remove();
    }
  };
}
export {
  Program,
  live,
  rank,
  run,
  score
};
