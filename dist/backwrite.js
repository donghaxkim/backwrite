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
function isInAstralSet(code, set) {
  var pos = 65536;
  for (var i2 = 0; i2 < set.length; i2 += 2) {
    pos += set[i2];
    if (pos > code) {
      return false;
    }
    pos += set[i2 + 1];
    if (pos >= code) {
      return true;
    }
  }
  return false;
}
function isIdentifierStart(code, astral) {
  if (code < 65) {
    return code === 36;
  }
  if (code < 91) {
    return true;
  }
  if (code < 97) {
    return code === 95;
  }
  if (code < 123) {
    return true;
  }
  if (code <= 65535) {
    return code >= 170 && nonASCIIidentifierStart.test(String.fromCharCode(code));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code, astralIdentifierStartCodes);
}
function isIdentifierChar(code, astral) {
  if (code < 48) {
    return code === 36;
  }
  if (code < 58) {
    return true;
  }
  if (code < 65) {
    return false;
  }
  if (code < 91) {
    return true;
  }
  if (code < 97) {
    return code === 95;
  }
  if (code < 123) {
    return true;
  }
  if (code <= 65535) {
    return code >= 170 && nonASCIIidentifier.test(String.fromCharCode(code));
  }
  if (astral === false) {
    return false;
  }
  return isInAstralSet(code, astralIdentifierStartCodes) || isInAstralSet(code, astralIdentifierCodes);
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
function isNewLine(code) {
  return code === 10 || code === 13 || code === 8232 || code === 8233;
}
function nextLineBreak(code, from, end) {
  if (end === void 0) end = code.length;
  for (var i2 = from; i2 < end; i2++) {
    var next = code.charCodeAt(i2);
    if (isNewLine(next)) {
      return i2 < end - 1 && next === 13 && code.charCodeAt(i2 + 1) === 10 ? i2 + 2 : i2 + 1;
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
function wordsRegexp(words) {
  return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"));
}
function codePointToString(code) {
  if (code <= 65535) {
    return String.fromCharCode(code);
  }
  code -= 65536;
  return String.fromCharCode((code >> 10) + 55296, (code & 1023) + 56320);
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
      var next = this.input.charAt(end);
      return end === this.input.length || next === ";" || next === "}" || lineBreak.test(spaceAfter[0]) && // After a line break, ++/-- start a new statement (ASI), while a
      // single + or - can continue the expression. Same for `in` /
      // `instanceof` vs an identifier that only looks like those keywords.
      !(/[(`.[/*%<>=,?^&]/.test(next) || (next === "+" || next === "-") && this.input.charAt(end + 1) !== next || next === "!" && this.input.charAt(end + 1) === "=" || next === "i" && keywordOpAt(this, end));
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
  var next = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next);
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
    var start = next;
    do {
      next += nextCh <= 65535 ? 1 : 2;
    } while (isIdentifierChar(nextCh = this.fullCharCodeAt(next)));
    if (nextCh === 92) {
      return true;
    }
    var ident = this.input.slice(start, next);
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
  var next = this.pos + skip[0].length, after;
  return !lineBreak.test(this.input.slice(this.pos, next)) && this.input.slice(next, next + 8) === "function" && (next + 8 === this.input.length || !(isIdentifierChar(after = this.fullCharCodeAt(next + 8)) || after === 92));
};
pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
  if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using")) {
    return false;
  }
  var skipRE = whitespaceRE(this.inModule);
  skipRE.lastIndex = this.pos;
  var skip = skipRE.exec(this.input);
  var next = this.pos + skip[0].length;
  if (lineBreak.test(this.input.slice(this.pos, next))) {
    return false;
  }
  if (isAwaitUsing) {
    var usingEndPos = next + 5, after;
    if (this.input.slice(next, usingEndPos) !== "using" || usingEndPos === this.input.length || isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) || after === 92) {
      return false;
    }
    skipRE.lastIndex = usingEndPos;
    var skipAfterUsing = skipRE.exec(this.input);
    next = usingEndPos + skipAfterUsing[0].length;
    if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next))) {
      return false;
    }
  }
  var ch = this.fullCharCodeAt(next);
  if (!isIdentifierStart(ch) && ch !== 92) {
    return false;
  }
  var idStart = next;
  do {
    next += ch <= 65535 ? 1 : 2;
  } while (isIdentifierChar(ch = this.fullCharCodeAt(next)));
  if (ch === 92) {
    return true;
  }
  var id = this.input.slice(idStart, next);
  if (keywordRelationalOperator.test(id)) {
    return false;
  }
  if (isFor && !isAwaitUsing && id === "of") {
    skipRE.lastIndex = next;
    var skipAfterOf = skipRE.exec(this.input);
    next = next + skipAfterOf[0].length;
    if (this.input.charCodeAt(next) !== 61 || // Check for ==, === and => operators
    (ch = this.input.charCodeAt(next + 1)) === 61 || ch === 62) {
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
        var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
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
  var simple = param.type === "Identifier";
  this.enterScope(simple ? SCOPE_SIMPLE_CATCH : 0);
  this.checkLValPattern(param, simple ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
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
    var id = used[i2];
    if (!hasOwn(declared, id.name)) {
      if (parent) {
        parent.used.push(id);
      } else {
        this.raiseRecoverable(id.start, "Private field '#" + id.name + "' must be declared in an enclosing class");
      }
    }
  }
};
function isPrivateNameConflicted(privateNameMap, element) {
  var name = element.key.name;
  var curr = privateNameMap[name];
  var next = "true";
  if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
    next = (element.static ? "s" : "i") + element.kind;
  }
  if (curr === "iget" && next === "iset" || curr === "iset" && next === "iget" || curr === "sget" && next === "sset" || curr === "sset" && next === "sget") {
    privateNameMap[name] = "true";
    return false;
  } else if (!curr) {
    privateNameMap[name] = next;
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
    var last = exprList[end - 1];
    if (this.options.ecmaVersion === 6 && isBinding && last && last.type === "RestElement" && last.argument.type !== "Identifier") {
      this.unexpected(last.argument.start);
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
      var rest = this.parseRestBinding();
      this.parseBindingListItem(rest);
      elts.push(rest);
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
pp$7.parseMaybeDefault = function(startPos, startLoc, left) {
  left = left || this.parseBindingAtom();
  if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) {
    return left;
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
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
  var left = this.parseMaybeConditional(forInit, refDestructuringErrors);
  if (afterLeftParse) {
    left = afterLeftParse.call(this, left, startPos, startLoc);
  }
  if (this.type.isAssign) {
    var node = this.startNodeAt(startPos, startLoc);
    node.operator = this.value;
    if (this.type === types$1.eq) {
      left = this.toAssignable(left, false, refDestructuringErrors);
    }
    if (!ownDestructuringErrors) {
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
      if (refDestructuringErrors.shorthandAssign >= left.start) {
        refDestructuringErrors.shorthandAssign = -1;
      }
      if (refDestructuringErrors.doubleProto >= left.start) {
        refDestructuringErrors.doubleProto = -1;
      }
    }
    if (this.type === types$1.eq) {
      this.checkLValPattern(left);
    } else {
      this.checkLValSimple(left);
    }
    node.left = left;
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
  return left;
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
pp$5.parseExprOp = function(left, leftStartPos, leftStartLoc, minPrec, forInit) {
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
      var node = this.buildBinary(leftStartPos, leftStartLoc, left, right, op2, logical || coalesce);
      if (logical && this.type === types$1.coalesce || coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND)) {
        this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
      }
      return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit);
    }
  }
  return left;
};
pp$5.buildBinary = function(startPos, startLoc, left, right, op2, logical) {
  if (right.type === "PrivateIdentifier") {
    this.raise(right.start, "Private identifier can only be left side of binary expression");
  }
  var node = this.startNodeAt(startPos, startLoc);
  node.left = left;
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
      var id = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id.name === "async" && !this.canInsertSemicolon() && this.type === types$1._function) {
        this.overrideContext(types.f_expr);
        this.next();
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit);
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow)) {
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], false, forInit);
        }
        if (this.options.ecmaVersion >= 8 && id.name === "async" && this.type === types$1.name && !containsEsc && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow)) {
            this.unexpected();
          }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], true, forInit);
        }
      }
      return id;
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
pp$3.checkLocalExport = function(id) {
  if (this.scopeStack[0].lexical.indexOf(id.name) === -1 && this.scopeStack[0].var.indexOf(id.name) === -1) {
    this.undefinedExports[id.name] = id;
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
  for (var mark = this; mark; mark = mark.parent) {
    mark.mark = this;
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
  var next = s.charCodeAt(i2 + 1);
  return next >= 56320 && next <= 57343 ? (c << 10) + next - 56613888 : c;
};
RegExpValidationState.prototype.nextIndex = function nextIndex(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return l;
  }
  var c = s.charCodeAt(i2), next;
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l || (next = s.charCodeAt(i2 + 1)) < 56320 || next > 57343) {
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
    var known = state.groupNames[state.lastStringValue];
    if (known) {
      if (trackDisjunction) {
        for (var i2 = 0, list2 = known; i2 < list2.length; i2 += 1) {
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
      (known || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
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
          var trail2 = state.lastIntValue;
          if (trail2 >= 56320 && trail2 <= 57343) {
            state.lastIntValue = (lead - 55296) * 1024 + (trail2 - 56320) + 65536;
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
    var left = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassAtom(state)) {
      var right = state.lastIntValue;
      if (state.switchU && (left === -1 || right === -1)) {
        state.raise("Invalid character class");
      }
      if (left !== -1 && right !== -1 && left > right) {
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
    var left = state.lastIntValue;
    if (state.eat(
      45
      /* - */
    ) && this.regexp_eatClassSetCharacter(state)) {
      var right = state.lastIntValue;
      if (left !== -1 && right !== -1 && left > right) {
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
  var count = 0;
  while (this.regexp_eatClassSetCharacter(state)) {
    count++;
  }
  return count === 1 ? CharSetOk : CharSetString;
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
pp.readToken = function(code) {
  if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92) {
    return this.readWord();
  }
  return this.getTokenFromCode(code);
};
pp.fullCharCodeAt = function(pos) {
  var code = this.input.charCodeAt(pos);
  if (code <= 55295 || code >= 56320) {
    return code;
  }
  var next = this.input.charCodeAt(pos + 1);
  return next <= 56319 || next >= 57344 ? code : (code << 10) + next - 56613888;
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
  var next = this.input.charCodeAt(this.pos + 1);
  if (next >= 48 && next <= 57) {
    return this.readNumber(true);
  }
  var next2 = this.input.charCodeAt(this.pos + 2);
  if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) {
    this.pos += 3;
    return this.finishToken(types$1.ellipsis);
  } else {
    ++this.pos;
    return this.finishToken(types$1.dot);
  }
};
pp.readToken_slash = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (this.exprAllowed) {
    ++this.pos;
    return this.readRegexp();
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.slash, 1);
};
pp.readToken_mult_modulo_exp = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  var size = 1;
  var tokentype = code === 42 ? types$1.star : types$1.modulo;
  if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
    ++size;
    tokentype = types$1.starstar;
    next = this.input.charCodeAt(this.pos + 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, size + 1);
  }
  return this.finishOp(tokentype, size);
};
pp.readToken_pipe_amp = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (this.options.ecmaVersion >= 12) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 === 61) {
        return this.finishOp(types$1.assign, 3);
      }
    }
    return this.finishOp(code === 124 ? types$1.logicalOR : types$1.logicalAND, 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(code === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1);
};
pp.readToken_caret = function() {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.bitwiseXOR, 1);
};
pp.readToken_plus_min = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === code) {
    if (next === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
      this.skipLineComment(3);
      this.skipSpace();
      return this.nextToken();
    }
    return this.finishOp(types$1.incDec, 2);
  }
  if (next === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.plusMin, 1);
};
pp.readToken_lt_gt = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  var size = 1;
  if (next === code) {
    size = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
    if (this.input.charCodeAt(this.pos + size) === 61) {
      return this.finishOp(types$1.assign, size + 1);
    }
    return this.finishOp(types$1.bitShift, size);
  }
  if (next === 33 && code === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45) {
    this.skipLineComment(4);
    this.skipSpace();
    return this.nextToken();
  }
  if (next === 61) {
    size = 2;
  }
  return this.finishOp(types$1.relational, size);
};
pp.readToken_eq_excl = function(code) {
  var next = this.input.charCodeAt(this.pos + 1);
  if (next === 61) {
    return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2);
  }
  if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) {
    this.pos += 2;
    return this.finishToken(types$1.arrow);
  }
  return this.finishOp(code === 61 ? types$1.eq : types$1.prefix, 1);
};
pp.readToken_question = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  if (ecmaVersion2 >= 11) {
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 46) {
      var next2 = this.input.charCodeAt(this.pos + 2);
      if (next2 < 48 || next2 > 57) {
        return this.finishOp(types$1.questionDot, 2);
      }
    }
    if (next === 63) {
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
  var code = 35;
  if (ecmaVersion2 >= 13 && this.pos < this.input.length - 1) {
    ++this.pos;
    code = this.fullCharCodeAtPos();
    if (isIdentifierStart(code, true) || code === 92) {
      return this.finishToken(types$1.privateId, this.readWord1());
    }
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};
pp.getTokenFromCode = function(code) {
  switch (code) {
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
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 120 || next === 88) {
        return this.readRadixNumber(16);
      }
      if (this.options.ecmaVersion >= 6) {
        if (next === 111 || next === 79) {
          return this.readRadixNumber(8);
        }
        if (next === 98 || next === 66) {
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
      return this.readString(code);
    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47:
      return this.readToken_slash();
    case 37:
    case 42:
      return this.readToken_mult_modulo_exp(code);
    case 124:
    case 38:
      return this.readToken_pipe_amp(code);
    case 94:
      return this.readToken_caret();
    case 43:
    case 45:
      return this.readToken_plus_min(code);
    case 60:
    case 62:
      return this.readToken_lt_gt(code);
    case 61:
    case 33:
      return this.readToken_eq_excl(code);
    case 63:
      return this.readToken_question();
    case 126:
      return this.finishOp(types$1.prefix, 1);
    case 35:
      return this.readToken_numberSign();
  }
  this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
};
pp.finishOp = function(type, size) {
  var str2 = this.input.slice(this.pos, this.pos + size);
  this.pos += size;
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
    var code = this.input.charCodeAt(this.pos), val = void 0;
    if (allowSeparators && code === 95) {
      if (isLegacyOctalNumericLiteral) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals");
      }
      if (lastCode === 95) {
        this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore");
      }
      if (i2 === 0) {
        this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits");
      }
      lastCode = code;
      continue;
    }
    if (code >= 97) {
      val = code - 97 + 10;
    } else if (code >= 65) {
      val = code - 65 + 10;
    } else if (code >= 48 && code <= 57) {
      val = code - 48;
    } else {
      val = Infinity;
    }
    if (val >= radix) {
      break;
    }
    lastCode = code;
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
  var next = this.input.charCodeAt(this.pos);
  if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next === 110) {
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
  if (next === 46 && !octal) {
    ++this.pos;
    this.readInt(10);
    next = this.input.charCodeAt(this.pos);
  }
  if ((next === 69 || next === 101) && !octal) {
    next = this.input.charCodeAt(++this.pos);
    if (next === 43 || next === 45) {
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
  var ch = this.input.charCodeAt(this.pos), code;
  if (ch === 123) {
    if (this.options.ecmaVersion < 6) {
      this.unexpected();
    }
    var codePos = ++this.pos;
    code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
    ++this.pos;
    if (code > 1114111) {
      this.invalidStringToken(codePos, "Code point out of bounds");
    }
  } else {
    code = this.readHexChar(4);
  }
  return code;
};
pp.readString = function(quote) {
  var out = "", chunkStart = ++this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(this.start, "Unterminated string constant");
    }
    var ch = this.input.charCodeAt(this.pos);
    if (ch === quote) {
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

// src/compile.js
var MARK = "/*backwrite*/";
var T = "__t";
var FN = /* @__PURE__ */ new Set(["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"]);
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
var isNum = (n) => n.type === "Literal" && typeof n.value === "number";
var isStr = (n) => n.type === "Literal" && typeof n.value === "string";
var isNeg = (n) => n.type === "UnaryExpression" && n.operator === "-" && isNum(n.argument);
function annotate(ast, src) {
  const lits = [], byNode = /* @__PURE__ */ new Map(), reassigned = /* @__PURE__ */ new Set();
  (function scan(n) {
    if (n.type === "AssignmentExpression" && n.left.type === "Identifier") reassigned.add(n.left.name);
    if (n.type === "UpdateExpression" && n.argument.type === "Identifier") reassigned.add(n.argument.name);
    children(n).forEach(scan);
  })(ast);
  const path = [];
  function describe(node) {
    let role = null, label2 = "";
    let child = node;
    for (let i2 = path.length - 1; i2 >= 0; i2--) {
      const p = path[i2];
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
    return { role: role || "formula", label: label2.replace(/^\./, "") };
  }
  function add(node, kind, value, start, end) {
    const d = describe(node), parent = path[path.length - 1];
    const lit = { id: lits.length, kind, value, start, end, raw: src.slice(start, end), ...d, tight: !!parent && (parent.type === "BinaryExpression" || parent.type === "UnaryExpression" || parent.type === "MemberExpression") };
    lits.push(lit);
    byNode.set(node, lit);
  }
  ;
  (function walk(n, parent) {
    if (n.directive) return;
    if (isNeg(n)) return add(n, "num", -n.argument.value, n.start, n.end);
    if (isNum(n)) return add(n, "num", n.value, n.start, n.end);
    if (isStr(n)) return add(n, "str", n.value, n.start, n.end);
    if (n.type === "TaggedTemplateExpression") {
      path.push(n);
      walk(n.tag, n);
      n.quasi.expressions.forEach((e) => walk(e, n));
      path.pop();
      return;
    }
    if (n.type === "TemplateElement") return add(n, "tpl", n.value.cooked, n.start, n.end);
    path.push(n);
    for (const c of children(n)) {
      if ((n.type === "Property" || n.type === "PropertyDefinition" || n.type === "MethodDefinition") && c === n.key && !n.computed) continue;
      if (n.type === "Property" && n.shorthand && c === n.key) continue;
      walk(c, n);
    }
    path.pop();
  })(ast, null);
  return { lits, byNode };
}
function compile(src, explain = false) {
  let ast;
  try {
    ast = parse3(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: true });
  } catch (e) {
    if (/'import' and 'export'/.test(e.message)) e.message = "import and export are not supported yet. Paste a plain script.";
    throw e;
  }
  const { lits, byNode } = annotate(ast, src);
  const sites = [], marks = [];
  let temps = [], tempN = 0;
  const temp = () => {
    const t = T + ++tempN;
    temps.push(t);
    return t;
  };
  const site = (n) => {
    sites.push({ start: n.start, end: n.end });
    return sites.length - 1;
  };
  const mark = (n, extra) => explain ? "," + (marks.push({ start: n.start, end: n.end, ...extra }) - 1) : "";
  const member = (n) => mark(n, { of: [n.object.start, n.object.end] });
  const decl = (list2) => list2.length ? `let ${list2.join(",")};` : "";
  function splice2(node, reps, from = node.start, to = node.end) {
    reps.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let out = "", at2 = from;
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
    const outer = temps;
    const params = n.params.map((p) => rep(p, pattern(p)));
    temps = [];
    let text;
    if (n.body.type === "BlockStatement") {
      const dirs2 = n.body.body.filter((s) => s.directive);
      const cut = dirs2.length ? dirs2[dirs2.length - 1].end : n.body.start + 1;
      const stmts = n.body.body.filter((s) => !s.directive).map((s) => rep(s, gen(s)));
      const head = [cut, cut, (dirs2.length ? ";" : MARK) + decl(temps)];
      const first = dirs2.length ? [[n.body.start + 1, n.body.start + 1, MARK]] : [];
      text = splice2(n, [...params, ...n.computed ? [] : [], ...first, head, ...stmts]);
    } else {
      const from = n.params.length ? n.params[n.params.length - 1].end : n.start;
      const arrow = src.slice(from, n.body.start).lastIndexOf("=>") + from + 2;
      const body2 = gen(n.body);
      const inner = splice2(n, [rep(n.body, body2)], arrow, n.end);
      text = splice2(n, [...params, [arrow, n.end, `{${MARK}${decl(temps)}return (${inner});}`]]);
    }
    temps = outer;
    return text;
  }
  const key = (m) => m.computed ? gen(m.property) : JSON.stringify(m.property.name);
  const native = (m) => m.object.type === "Super" || m.property.type === "PrivateIdentifier";
  const args = (list2) => "[" + list2.map(gen).join(",") + "]";
  const test = (n) => `${T}.t(${gen(n)}${checks(n) ? "" : mark(n)})`;
  function chain(n) {
    const conds = [];
    const guard = (text, ref2) => {
      const t = temp();
      conds.push([t, text, ref2]);
      return t;
    };
    const walk = (n2) => {
      if (n2.type === "MemberExpression") {
        let o = walk(n2.object);
        if (n2.optional) o = guard(o);
        if (n2.property.type === "PrivateIdentifier") return `${o}.#${n2.property.name}`;
        return `${T}.get(${o},${key(n2)}${member(n2)})`;
      }
      if (n2.type === "CallExpression") {
        const c = n2.callee;
        if (c.type === "MemberExpression" && !native(c)) {
          let o = walk(c.object);
          if (c.optional) o = guard(o);
          if (n2.optional) {
            const r = guard(`${T}.ref(${o},${key(c)})`, true);
            return `${T}.callref(${r},${args(n2.arguments)},${site(n2)})`;
          }
          return `${T}.callm(${o},${key(c)},${args(n2.arguments)},${site(n2)})`;
        }
        let f = walk(c);
        if (n2.optional) f = guard(f);
        return `${T}.call(${f},${args(n2.arguments)},${site(n2)})`;
      }
      return gen(n2);
    };
    const body2 = walk(n);
    return conds.reduceRight((acc, [t, text, ref2]) => `((${t}=${text})${ref2 ? ".v" : ""}==null?undefined:${acc})`, body2);
  }
  function loop(n, reps) {
    reps.push(rep(n.body, `{${T}.tick();${gen(n.body)}}`));
    return splice2(n, reps);
  }
  const semi = (text) => /;\s*$/.test(text) ? text : text + ";";
  const branch = /* @__PURE__ */ new Map();
  if (explain) (function walk(n, b) {
    if (n.type === "Literal" && typeof n.value === "boolean" && b) branch.set(n, b);
    for (const c of children(n)) walk(c, FN.has(c.type) ? null : (n.type === "IfStatement" || n.type === "ConditionalExpression") && c !== n.test ? { test: n.test, was: c === n.consequent } : b);
  })(ast, null);
  function gen(n) {
    const lit = byNode.get(n);
    if (lit) return `${T}.L(${lit.id})`;
    if (explain && n.type === "Literal" && typeof n.value === "boolean") {
      const b = branch.get(n);
      return `${T}.fixed(${n.value}${mark(n)}${b ? `${mark(b.test)},${b.was}` : ""})`;
    }
    switch (n.type) {
      case "ExpressionStatement":
        if (n.directive) return src.slice(n.start, n.end);
        if (n.expression.type === "UpdateExpression" && n.expression.argument.type === "Identifier") return update(n.expression, true) + ";";
        return semi(splice2(n, [rep(n.expression, gen(n.expression))]));
      case "VariableDeclaration":
        return semi(splice2(n, n.declarations.map((d) => rep(d, gen(d)))));
      case "VariableDeclarator":
        return splice2(n, [rep(n.id, pattern(n.id)), ...n.init ? [rep(n.init, gen(n.init))] : []]);
      case "ReturnStatement":
      case "ThrowStatement":
        return semi(generic(n));
      case "PropertyDefinition":
        return semi(splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], ...n.value ? [rep(n.value, gen(n.value))] : []]));
      case "MethodDefinition":
        return splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], rep(n.value, gen(n.value))]);
      case "ClassBody":
        return splice2(n, [[n.start + 1, n.start + 1, MARK], ...n.body.map((b) => rep(b, gen(b)))]);
      case "FunctionDeclaration":
      case "FunctionExpression":
      case "ArrowFunctionExpression":
        return fn(n);
      case "Property": {
        if (n.shorthand) return src.slice(n.start, n.end);
        return splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], rep(n.value, !n.computed && !n.method && (n.key.name ?? n.key.value) === "__proto__" ? `${T}.u(${gen(n.value)})` : gen(n.value))]);
      }
      case "SequenceExpression":
        return `(${generic(n)})`;
      case "TemplateLiteral":
        return `${T}.T([${n.quasis.map((q) => byNode.get(q).id)}],[${n.expressions.map(gen).join(",")}])`;
      case "TaggedTemplateExpression":
        return splice2(n, [rep(n.tag, gen(n.tag)), ...n.quasi.expressions.map((e) => rep(e, `${T}.u(${gen(e)})`))]);
      case "BinaryExpression":
        if (n.left.type === "PrivateIdentifier") return splice2(n, [rep(n.right, gen(n.right))]);
        return `${T}.B(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)}${COMPARES.test(n.operator) ? mark(n) : ""})`;
      case "LogicalExpression": {
        const t = temp(), l = `${t}=${gen(n.left)}`, m = n.operator === "??" || checks(n.left) ? "" : mark(n.left);
        if (n.operator === "&&") return `(${T}.t(${l}${m})?${gen(n.right)}:${t})`;
        if (n.operator === "||") return `(${T}.t(${l}${m})?${t}:${gen(n.right)})`;
        return `((${l})!=null?${t}:${gen(n.right)})`;
      }
      case "ConditionalExpression":
        return `(${test(n.test)}?${gen(n.consequent)}:${gen(n.alternate)})`;
      case "UnaryExpression":
        if (n.operator === "typeof") return n.argument.type === "Identifier" ? `(typeof ${n.argument.name}==="undefined"?"undefined":${T}.type(${n.argument.name}))` : `${T}.type(${gen(n.argument)})`;
        if (n.operator === "!" && explain) return `${T}.not(${test(n.argument)}${mark(n)})`;
        if (n.operator === "!") return `(!${test(n.argument)})`;
        if (n.operator === "delete") {
          const a = n.argument;
          return a.type === "MemberExpression" ? splice2(n, [rep(a, pattern(a))]) : src.slice(n.start, n.end);
        }
        if (n.operator === "void") return `(void ${gen(n.argument)})`;
        return `${T}.U(${JSON.stringify(n.operator)},${gen(n.argument)})`;
      case "UpdateExpression":
        return update(n, false);
      case "AssignmentExpression":
        return assign(n);
      case "MemberExpression":
        if (native(n)) return splice2(n, [...n.object.type === "Super" ? [] : [rep(n.object, gen(n.object))], ...n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : []]);
        return `${T}.get(${gen(n.object)},${key(n)}${member(n)})`;
      case "ChainExpression":
        return chain(n.expression);
      case "CallExpression": {
        const c = n.callee;
        if (c.type === "MemberExpression" && c.object.type === "Super") return `${T}.sup(${gen(c)},this,${args(n.arguments)},${site(n)})`;
        if (c.type === "Super" || c.type === "MemberExpression" && native(c))
          return splice2(n, [...c.type === "Super" ? [] : [rep(c, gen(c))], ...n.arguments.map((a) => rep(a, gen(a)))]);
        if (c.type === "MemberExpression") return `${T}.callm(${gen(c.object)},${key(c)},${args(n.arguments)},${site(n)})`;
        return `${T}.call(${gen(c)},${args(n.arguments)},${site(n)})`;
      }
      case "NewExpression":
        return `${T}.new(${gen(n.callee)},${args(n.arguments)}${mark(n)})`;
      case "SpreadElement":
        return `...${T}.it(${gen(n.argument)}${mark(n.argument)})`;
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
        if (explain && n.type === "ForInStatement" && n.left.type === "VariableDeclaration" && n.left.kind !== "var" && n.left.declarations[0].id.type === "Identifier") {
          const k = T + "k" + ++tempN;
          return `for(const ${k} in ${T}.u(${gen(n.right)})){${T}.tick();${n.left.kind} ${n.left.declarations[0].id.name}=${T}.name(${k}${mark(n.right)});${gen(n.body)}}`;
        }
        const left = n.left.type === "VariableDeclaration" ? splice2(n.left, n.left.declarations.map((d) => rep(d.id, pattern(d.id)))) : pattern(n.left);
        return loop(n, [rep(n.left, left), rep(n.right, `${T}.${n.type === "ForOfStatement" ? "it" : "u"}(${gen(n.right)}${n.type === "ForOfStatement" ? mark(n.right) : ""})`)]);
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
  function update(n, discard) {
    const d = n.operator === "++" ? 1 : -1, a = n.argument;
    if (a.type === "Identifier") {
      if (n.prefix || discard) return `(${a.name}=${T}.inc(${a.name},${d}))`;
      const t = temp();
      return `(${t}=${T}.num(${a.name}),${a.name}=${T}.inc(${t},${d}),${t})`;
    }
    if (native(a)) return splice2(n, [rep(a, gen(a))]);
    return `${T}.upd(${gen(a.object)},${key(a)},${d},${n.prefix})`;
  }
  function assign(n) {
    const { left, right, operator: op2 } = n;
    const member2 = left.type === "MemberExpression";
    if (op2 === "=") {
      if (member2 && !native(left)) return `${T}.set(${gen(left.object)},${key(left)},${gen(right)},${site(n)})`;
      return `(${splice2(n, [rep(left, member2 ? gen(left) : pattern(left)), rep(right, gen(right))])})`;
    }
    const bin = op2.slice(0, -1), logical = bin === "&&" || bin === "||" || bin === "??";
    if (!member2 || native(left)) {
      const L = member2 ? gen(left) : left.name;
      if (!logical) return `(${L}=${T}.B(${JSON.stringify(bin)},${L},${gen(right)}))`;
      const set2 = `(${L}=${gen(right)})`;
      return bin === "&&" ? `(${T}.t(${L})?${set2}:${L})` : bin === "||" ? `(${T}.t(${L})?${L}:${set2})` : `(${L}!=null?${L}:${set2})`;
    }
    const ref2 = `${T}.ref(${gen(left.object)},${key(left)})`;
    if (!logical) return `${T}.opset(${ref2},${JSON.stringify(bin)},${gen(right)},${site(n)})`;
    const t = temp(), set = `${T}.set(${t}.o,${t}.k,${gen(right)},${site(n)})`;
    return bin === "&&" ? `(${T}.t((${t}=${ref2}).v)?${set}:${t}.v)` : bin === "||" ? `(${T}.t((${t}=${ref2}).v)?${t}.v:${set})` : `((${t}=${ref2}).v!=null?${t}.v:${set})`;
  }
  const dirs = ast.body.filter((s) => s.directive);
  const body = splice2(ast, ast.body.map((s) => rep(s, gen(s))), 0, src.length);
  const strict = dirs.some((d) => d.directive === "use strict") ? '"use strict";' : "";
  return { code: strict + decl(temps) + body.replace(/^#!/, "//"), lits, sites, marks, ast };
}

// src/runtime.js
var N = class {
  constructor(t, v) {
    this.t = t;
    this.v = v;
  }
  valueOf() {
    return this.v;
  }
  toString() {
    return String(this.v);
  }
  toJSON() {
    return this.v;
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
  return Array.from(x.v, (c) => slice(x, at2, at2 += c.length));
};
var u = (x) => x instanceof N ? x.v : x;
var mk = (t, v, props) => Object.assign(new N(t, v), props);
var K = (v) => mk("k", v);
var isObj = (x) => x !== null && (typeof x === "object" || typeof x === "function") && !(x instanceof N);
var wrap = (x) => x instanceof N ? x : K(x);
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
for (const k of ["abs", "round", "floor", "ceil", "trunc", "sqrt", "cbrt", "exp", "expm1", "log", "log2", "log10", "log1p", "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "sinh", "cosh", "tanh", "hypot", "sign", "fround"]) OPS[k] = Math[k];
var op = (name, ...args) => args.some((a) => a instanceof N) ? mk("op", OPS[name](...args.map(u)), { op: name, args: args.map(wrap) }) : OPS[name](...args);
var fmt = (num2, f, plain) => mk("fmt", f(num2.v), { num: num2, f, plain: !!plain });
var str = (x) => !(x instanceof N) ? x : typeof x.v === "number" ? fmt(x, String, true) : typeof x.v === "string" ? x : mk(x.t, String(x.v), { o: x.o });
function cat(parts) {
  const ps = parts.map((p) => p instanceof N ? str(p) : K(String(p)));
  return mk("cat", ps.map((p) => p.v).join(""), { parts: ps });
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
    return got.length === 1 ? got[0] : mk("cat", n.v.slice(s, e), { parts: got });
  }
  if (n.t === "sub") return mk("sub", n.v.slice(s, e), { src: n.src, s: n.s + s, e: n.s + e });
  return mk("sub", n.v.slice(s, e), { src: n, s, e });
}
var parseNode = (n, f) => {
  const p = flat(n);
  if (p.length === 1 && p[0].t === "fmt" && p[0].plain) return p[0].num;
  return mk("parse", f(n.v), { str: n, f });
};
var num = (x) => x instanceof N ? typeof x.v === "string" ? parseNode(x, Number) : x : x;
function deep(x, seen = /* @__PURE__ */ new Map()) {
  if (x instanceof N) return x.v;
  if (typeof x !== "object" || x === null) return x;
  if (seen.has(x)) return seen.get(x);
  const arr = Array.isArray(x), proto = Object.getPrototypeOf(x);
  if (x instanceof Map) {
    const m = /* @__PURE__ */ new Map();
    seen.set(x, m);
    for (const [k, v] of x) m.set(k, deep(v, seen));
    return m;
  }
  if (!arr && proto !== Object.prototype && proto !== null) return x;
  const copy = arr ? [] : Object.create(proto);
  seen.set(x, copy);
  let changed = false;
  for (const k of Object.keys(x)) {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (d.get) return seen.set(x, x), x;
    const v = deep(x[k], seen);
    if (v !== x[k]) changed = true;
    copy[k] = v;
  }
  if (arr) copy.length = x.length;
  if (!changed) seen.set(x, x);
  return changed ? copy : x;
}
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
      r = !!d.set && /\[native code\]/.test(Function.prototype.toString.call(d.set));
      break;
    }
  }
  m.set(k, r);
  return r;
}
function createRuntime(lits, opts = {}) {
  const written = /* @__PURE__ */ new WeakMap(), ready = [];
  const blind = /* @__PURE__ */ new Map(), carries = opts.carries || ((x) => x instanceof N);
  const outputs = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map(), owner = /* @__PURE__ */ new WeakMap(), last = /* @__PURE__ */ new WeakMap(), cleanup = [];
  const mine = /* @__PURE__ */ new WeakMap(), nodes = new Array(lits.length);
  const limit = opts.maxLoops ?? 2e6;
  let ticks = 0, seed = 49734321, clock = opts.now ?? 17672256e5;
  function record(site, info, node) {
    const n = counts.get(site) || 0;
    counts.set(site, n + 1);
    const key = site + ":" + n;
    if (info.el) {
      let was = written.get(info.el);
      if (!was) written.set(info.el, was = /* @__PURE__ */ new Map());
      const slot = info.kind + " " + (info.name || ""), old = was.get(slot);
      if (old !== void 0) {
        outputs.delete(old);
        blind.delete(old);
      }
      was.set(slot, key);
    }
    if (!(node instanceof N) && !info.always) {
      if (info.kind === "text" || typeof node === "number" || typeof node === "string" && /^\s*[-.\d]/.test(node)) blind.set(key, { key, site, ...info, node: K(typeof node === "number" ? node : String(node)), blind: true, get value() {
        return node;
      } });
      return;
    }
    outputs.set(key, { key, site, ...info, node: node instanceof N ? node : null, get value() {
      return u(node);
    } });
  }
  const ours = (f) => {
    let r = mine.get(f);
    if (r === void 0) mine.set(f, r = Function.prototype.toString.call(f).includes(MARK));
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
      const r = invoke(ex, o, [hint]);
      if (r instanceof N || r === null || typeof r !== "object") return r;
      throw new TypeError("Cannot convert object to primitive value");
    }
    for (const k of hint === "string" ? ["toString", "valueOf"] : ["valueOf", "toString"]) {
      const f = o[k];
      if (typeof f === "function") {
        const r = Array.isArray(o) && f === AP2.toString ? invoke(AP2.join, o, []) : invoke(f, o, []);
        if (r instanceof N || r === null || typeof r !== "object" && typeof r !== "function") return r;
      }
    }
    throw new TypeError("Cannot convert object to primitive value");
  }
  const text = (x) => {
    x = prim(x, "string");
    return x instanceof N ? str(x) : `${x}`;
  };
  const special = /* @__PURE__ */ new Map();
  const def = (o, names, f) => {
    for (const k of names.split(" ")) if (o && o[k]) special.set(o[k], typeof f === "function" ? (self, a, s) => f(self, a, s, o[k], k) : f);
  };
  const raw = (self, a, s, f) => f.apply(self, a.map(cb));
  const AP2 = Array.prototype;
  def(AP2, "push unshift splice concat slice map forEach reduce reduceRight flat flatMap reverse fill pop shift entries values at sort toSorted toReversed toSpliced with copyWithin", raw);
  def(AP2, "filter find findIndex findLast findLastIndex some every", (self, a, s, f) => f.call(self, truthy(a[0]), a[1]));
  def(AP2, "includes indexOf lastIndexOf", (self, a, s, f) => f.apply(AP2.map.call(self, u), a.map(u)));
  def(AP2, "join", (self, a) => {
    const sep = a.length && a[0] !== void 0 ? a[0] : ",", parts = [];
    AP2.forEach.call(AP2.slice.call(self), (x, i2) => {
      if (i2) parts.push(sep);
      parts.push(x == null ? "" : text(x));
    });
    return parts.some((p) => p instanceof N) ? cat(parts) : parts.join("");
  });
  def(Array, "from of", (self, a, s, f, k) => k === "from" ? Array.from(rt.it(a[0]), ...a.slice(1).map(cb)) : raw(self, a, s, f));
  const plainArgs = (self, a, s, f) => f.apply(self, a.map((x) => x instanceof N ? x.v : cb(x)));
  def(Object, Object.getOwnPropertyNames(Object).filter((k) => typeof Object[k] === "function").join(" "), plainArgs);
  def(Object.prototype, "hasOwnProperty isPrototypeOf propertyIsEnumerable", plainArgs);
  def(Reflect, Reflect.ownKeys(Reflect).filter((k) => typeof k === "string").join(" "), (self, a, s, f, k) => f.apply(self, a.map((x, i2) => k === "set" && i2 === 2 || k === "apply" ? x : x instanceof N ? x.v : x)));
  def(WeakSet.prototype, "add has delete", plainArgs);
  def(WeakMap.prototype, "get has delete", plainArgs);
  def(Object, "values entries fromEntries keys freeze create defineProperty groupBy isFrozen getPrototypeOf", (self, a, s, f) => f.apply(self, a.map((x, i2) => cb(i2 ? x : u(x)))));
  def(Object, "defineProperty", (self, a, s, f) => f.call(self, a[0], u(a[1]), Object.fromEntries(Object.entries(a[2]).map(([k, v]) => [k, k === "value" ? v : u(v)]))));
  def(JSON, "stringify", (self, a) => {
    const r = a[1];
    return JSON.stringify(u(a[0]), typeof r === "function" ? function(k, v) {
      return u(invoke(r, this, [k, v]));
    } : Array.isArray(r) ? deep(r).includes ? function(k, v) {
      v = u(v);
      return k === "" || Array.isArray(this) || deep(r).map(String).includes(k) ? v : void 0;
    } : r : (k, v) => u(v), u(a[2]));
  });
  def(Object, "assign", (self, a) => {
    const t = a[0];
    for (const o of a.slice(1)) if (o) for (const k of Object.keys(o)) rt.set(t, k, o[k], "assign");
    return t;
  });
  def(Map.prototype, "get has delete", (self, a, s, f) => f.call(self, u(a[0])));
  def(Map.prototype, "set", (self, a, s, f) => f.call(self, u(a[0]), a[1]));
  def(Map.prototype, "forEach", raw);
  def(Set.prototype, "add has delete", (self, a, s, f) => f.call(self, u(a[0])));
  def(Set.prototype, "forEach", raw);
  def(WeakMap.prototype, "set", raw);
  def(Promise.prototype, "then catch finally", raw);
  def(Promise, "resolve reject all allSettled race any", raw);
  def(Math, Object.getOwnPropertyNames(Math).filter((k) => OPS[k]).join(" "), (self, a, s, f, k) => op(k, ...a.map(num)));
  def(Math, "pow", (self, a) => rt.B("**", num(a[0]), num(a[1])));
  def(Math, "random", () => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  });
  def(Date, "now", () => clock);
  special.set(Number, (self, a) => a.length ? number(a[0]) : 0);
  special.set(parseFloat, (self, a) => numText(a[0], parseFloat));
  special.set(parseInt, (self, a) => a[0] instanceof N && typeof a[0].v === "number" ? op("trunc", a[0]) : numText(a[0], (s) => parseInt(s, u(a[1]))));
  special.set(Number.parseFloat, special.get(parseFloat));
  special.set(Number.parseInt, special.get(parseInt));
  special.set(String, (self, a) => a.length ? typeof a[0] === "symbol" ? String(a[0]) : text(a[0]) : "");
  special.set(Boolean, (self, a) => !!u(a[0]));
  const numText = (x, f) => x instanceof N ? typeof x.v === "number" ? x : parseNode(x, f) : f(x);
  const number = (x) => {
    x = prim(x, "number");
    return x instanceof N ? num(x) : Number(x);
  };
  const numeric = (x) => {
    x = prim(x, "number");
    return x instanceof N ? num(x) : typeof x === "bigint" ? x : Number(x);
  };
  const FP = Function.prototype;
  special.set(FP.call, (self, a, s) => invoke(self, a[0], a.slice(1), s));
  special.set(FP.apply, (self, a, s) => invoke(self, a[0], Array.from(a[1] || []), s));
  special.set(FP.bind, (self, a) => {
    if (!ours(self) && !special.has(self)) return FP.bind.apply(self, a);
    const b = function(...r) {
      return new.target ? Reflect.construct(self, [...a.slice(1), ...r]) : invoke(self, a[0], [...a.slice(1), ...r]);
    };
    mine.set(b, true);
    return b;
  });
  const G = opts.window || globalThis;
  for (const [k, clear] of [["setTimeout", "clearTimeout"], ["setInterval", "clearInterval"], ["requestAnimationFrame", "cancelAnimationFrame"]]) {
    const f = G[k];
    if (f) special.set(f, (self, a) => {
      const id = f.call(G, a[0], ...a.slice(1).map(u));
      cleanup.push(() => G[clear]?.(id));
      return id;
    });
  }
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
      record(s, { kind: "style", el: owner.get(self), name: String(u(a[0])) }, str(a[1]));
    });
  }
  function attr(el, name, node, site) {
    if (name === "style" && carries(node)) {
      for (const d of styles(node.v)) record(site, { kind: "style", el, name: d.name }, slice(node, d.s, d.e));
    } else record(site, { kind: "attr", el, name }, node);
  }
  function invoke(f, self, a, site) {
    if (typeof f !== "function") throw new TypeError(where(site) + " is not a function");
    if (ours(f)) return f.apply(self, a);
    const s = special.get(f);
    if (s) return s(self, a, site, f);
    return f.apply(u(self), a.map((x) => typeof x === "function" ? x : deep(x)));
  }
  const where = (s) => {
    const x = opts.sites?.[s];
    return x ? opts.source.slice(x.start, x.end).replace(/\((?:.|\n)*$/, "") || "That value" : "That value";
  };
  function primitive(o, k, a, site) {
    const v = u(o), t = typeof v;
    if (t === "number") {
      if (["toFixed", "toString", "toLocaleString", "toPrecision", "toExponential"].includes(k)) {
        const pa = a.map((x) => deep(x));
        return o instanceof N ? fmt(o, (x) => x[k](...pa), k === "toString" && !pa.length) : v[k](...pa);
      }
      if (k === "valueOf") return o;
    }
    if (t === "string") {
      const n = wrap(o), L = v.length, p = a.map(u);
      const idx = (i2, d) => i2 === void 0 ? d : i2 < 0 ? Math.max(L + Math.trunc(i2), 0) : Math.min(Math.trunc(i2) || 0, L);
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
          if (typeof p[0] === "string" || p[0] instanceof RegExp && !/\((?!\?)/.test(p[0].source)) {
            const parts = v.split(...p);
            let at2 = 0;
            return parts.map((x) => {
              const i2 = v.indexOf(x, at2);
              at2 = i2 + x.length;
              if (typeof p[0] === "string") at2 += p[0].length;
              else {
                const m = v.slice(at2).match(p[0]);
                if (m && m.index === 0) at2 += m[0].length;
              }
              return slice(n, i2, i2 + x.length);
            });
          }
          break;
        case "toUpperCase":
        case "toLowerCase": {
          const r = v[k]();
          return r.length === L ? mk("case", r, { src: n, f: (x) => x[k]() }) : r;
        }
        case "toString":
        case "valueOf":
          return o;
      }
      if (a.some((x) => x instanceof N) || o instanceof N) switch (k) {
        case "concat":
          return cat([o, ...a]);
        case "padStart":
        case "padEnd": {
          const r = v[k](...p);
          if (!(o instanceof N) || r.length === L) return o instanceof N ? o : r;
          const pad = K(k === "padStart" ? r.slice(0, r.length - L) : r.slice(L));
          return mk("pad", r, { src: n, f: (x) => x[k](...p), pad: pad.v, side: k });
        }
        case "replace":
        case "replaceAll": {
          const by = p[1];
          if (!(p[0] instanceof RegExp) && typeof p[0] !== "string" || typeof by === "object") break;
          const out = [];
          let at2 = 0;
          v[k](p[0], (...m) => {
            const named = typeof m[m.length - 1] === "object" ? m.pop() : null, i2 = m[m.length - 2], hit = m[0], groups = m.slice(1, -2);
            out.push(slice(n, at2, i2));
            at2 = i2 + hit.length;
            const here = slice(n, i2, at2);
            if (typeof by === "function") out.push(text(invoke(by, void 0, [here, ...groups, i2, o, ...named ? [named] : []])));
            else {
              const s = String(by);
              let from = 0;
              s.replace(/\$(?:([$&])|(\d\d?)|<([^>]*)>|([`']))/g, (all, c, d, name, side, j) => {
                let r;
                if (c) r = c === "$" ? "$" : here;
                else if (side) r = side === "`" ? slice(n, 0, i2) : slice(n, at2, L);
                else if (d) {
                  const g = +d <= groups.length && +d ? +d : +d[0] && +d[0] <= groups.length ? +d[0] : 0;
                  if (!g) return "";
                  r = (groups[g - 1] ?? "") + (String(g) === d || "0" + g === d ? "" : d.slice(1));
                } else if (named) r = named[name] ?? "";
                else return "";
                out.push(s.slice(from, j), r);
                from = j + all.length;
                return "";
              });
              out.push(from ? s.slice(from) : typeof a[1] === "object" && a[1] instanceof N ? a[1] : s);
            }
            return "";
          });
          out.push(slice(n, at2, L));
          return cat(out);
        }
      }
    }
    const f = v[k];
    if (typeof f !== "function") throw new TypeError(where(site) + " is not a function");
    if (ours(f)) return f.apply(v, a);
    return f.apply(v, a.map((x) => typeof x === "function" ? (...y) => u(invoke(x, void 0, y)) : deep(x)));
  }
  const step = (x, d) => {
    if (x instanceof N && x.by !== void 0) {
      const r2 = op("+", x.args[0], x.by + d);
      r2.by = x.by + d;
      return r2;
    }
    const r = op("+", x, d);
    if (r instanceof N && Number.isSafeInteger(x.v)) r.by = d;
    return r;
  };
  const LOG = /* @__PURE__ */ new Set(["log", "info", "warn", "error", "debug"]);
  const rt = {
    u,
    num: numeric,
    type: (x) => typeof u(x),
    t: (x) => !!u(x),
    L: (id) => nodes[id] ||= mk("lit", lits[id].value, { id }),
    tick() {
      if (++ticks > limit) throw new Error("Stopped: a loop ran more than " + limit.toLocaleString("en-US") + " times.");
    },
    T: (ids, xs) => {
      const p = [];
      ids.forEach((id, i2) => {
        p.push(rt.L(id));
        if (i2 < xs.length) p.push(text(xs[i2]));
      });
      return cat(p);
    },
    B(o, a, b) {
      const c = COMPARE[o];
      if (c) {
        const x2 = u(a), y2 = u(b);
        if (o === "===" || o === "!==" || o === "in" || o === "instanceof") return c(x2, y2);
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
      if (typeof x === "bigint" || typeof y === "bigint") return OPS[o](x, y);
      return op(o, num(a), num(b));
    },
    U(o, a) {
      if (isObj(a)) a = prim(a, "number");
      if (!(a instanceof N)) return o === "-" ? -a : o === "+" ? +a : ~a;
      return o === "+" ? num(a) : op(o === "-" ? "neg" : "~", num(a));
    },
    inc: (x, d) => typeof u(x) === "bigint" ? u(x) + BigInt(d) : step(numeric(x), d),
    ref: (o, k) => ({ o, k, v: rt.get(o, k) }),
    upd(o, k, d, prefix) {
      const old = numeric(rt.get(o, k)), next = rt.inc(old, d);
      rt.set(o, k, next);
      return prefix ? next : old;
    },
    opset: (r, o, x, s) => rt.set(r.o, r.k, rt.B(o, r.v, x), s),
    get(o, k) {
      k = u(k);
      if (o instanceof N) {
        const i2 = typeof k === "number" ? k : /^\d+$/.test(String(k)) ? +k : -1;
        return typeof o.v === "string" && i2 >= 0 && i2 < o.v.length ? slice(o, i2, i2 + 1) : o.v[k];
      }
      const v = o[k];
      if (k === "style" && o.nodeType === 1) owner.set(v, o);
      if (typeof v === "string" && (k === "innerHTML" || k === "textContent")) {
        const l = last.get(o);
        if (l && l.k === k && l.now === v) return l.node;
        return reread(o, k, v);
      }
      return v;
    },
    set(o, k, v, site) {
      k = u(k);
      if (o instanceof N) return v;
      if (!hostSetter(o, k)) {
        o[k] = v;
        return v;
      }
      o[k] = v instanceof N ? v.v : deep(v);
      const s = str(v);
      if (o.nodeType === void 0 && typeof o.cssText === "string") {
        const el = owner.get(o);
        if (k === "cssText") attr(el, "style", s, site);
        else record(site, { kind: "style", el, name: String(k).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) }, s);
      } else if (o.nodeType) {
        if (k === "innerHTML") html(o, s, site);
        else if (k === "style") attr(o, "style", s, site);
        else if (k === "textContent" || k === "innerText" || k === "data" || k === "nodeValue") record(site, { kind: "text", el: o }, s);
        else record(site, { kind: "attr", el: o, name: String(k) }, s);
        if (s instanceof N && (k === "innerHTML" || k === "textContent")) last.set(o, { k, now: o[k], node: s });
      }
      return v;
    },
    call: (f, a, s) => invoke(f, void 0, a, s),
    sup: (f, self, a, s) => invoke(f, self, a, s),
    callref: (r, a, s) => rt.callm(r.o, r.k, a, s),
    callm(o, k, a, s) {
      k = u(k);
      const v = u(o);
      if (typeof v === "string" || typeof v === "number") return primitive(o, k, a, s);
      if (typeof console !== "undefined" && v === console && LOG.has(k)) {
        a.forEach((x) => record(s, { kind: "log", always: true, method: k, order: outputs.size }, x));
        opts.onLog?.(k, a.map((x) => deep(x)), s);
        return;
      }
      if (k === "format" && v instanceof Intl.NumberFormat) return a[0] instanceof N ? fmt(num(a[0]), (x) => v.format(x)) : v.format(a[0]);
      const f = v[k];
      if (k === "writeText" || typeof f !== "function") {
        if (typeof f !== "function") throw new TypeError(where(s) + " is not a function");
      }
      return invoke(f, v, a, s);
    },
    new(C, a) {
      if (typeof C !== "function") throw new TypeError("Not a constructor");
      if (ours(C)) return Reflect.construct(C, a);
      if (C === Array) return a.length === 1 ? new Array(typeof u(a[0]) === "number" ? u(a[0]) : a[0]) : Array.of(...a);
      if (C === Map) return new Map(a[0] ? Array.from(a[0], (e) => [u(e[0]), e[1]]) : void 0);
      if (C === Set) return new Set(a[0] ? Array.from(rt.it(a[0]), u) : void 0);
      if (C === Promise || C === Proxy) return new C(...a);
      if (C === Date && !a.length) return new Date(clock);
      return new C(...a.map((x) => deep(x)));
    },
    it: (x) => x
  };
  function reread(el, k, v) {
    if (!v || !el.ownerDocument || !outputs.size) return v;
    const node = (x2, slot) => {
      const key = written.get(x2)?.get(slot);
      return key === void 0 ? null : outputs.get(key)?.node;
    };
    const textOf = (x2) => node(x2, "text ") || (x2.parentNode.childNodes.length === 1 ? node(x2.parentNode, "text ") : null);
    const walker = el.ownerDocument.createTreeWalker(el, k === "textContent" ? 4 : 5), parts = [];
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
  function html(el, s, site) {
    if (!carries(s)) return;
    const toks = tokenize(s.v), walker = el.ownerDocument.createTreeWalker(el, 5);
    let at2 = 0, x;
    while (x = walker.nextNode()) {
      const text2 = x.nodeType === 3;
      if (text2 && !x.data.trim()) continue;
      let i2 = at2;
      while (i2 < toks.length && !(text2 ? toks[i2].text && s.v.slice(toks[i2].s, toks[i2].e) === x.data : toks[i2].tag === x.localName.toLowerCase())) i2++;
      if (i2 === toks.length) continue;
      at2 = i2 + 1;
      if (text2) record(site, { kind: "text", el: x }, slice(s, toks[i2].s, toks[i2].e));
      else for (const a of toks[i2].attrs) attr(x, a.name, slice(s, a.s, a.e), site);
    }
  }
  return { rt, start, outputs, blind, ours, special, record, dispose: () => {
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
    out.push({ tag: m[1].toLowerCase(), attrs });
  }
  text(at2, h.length);
  return out;
}

// src/solve.js
var kids = (n) => n.t === "op" ? n.args : n.t === "cat" ? n.parts : n.t === "fmt" ? [n.num] : n.t === "parse" ? [n.str] : n.src ? [n.src] : [];
function leaves(root) {
  const seen = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map(), stack = [root];
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen.has(n)) continue;
    seen.add(n);
    if (n.t === "lit" && typeof n.v === "number") out.set(n, n);
    else if (n.t === "parse" && textSource(n.str) && Number.isFinite(n.v)) {
      out.set(n, n);
      continue;
    }
    stack.push(...kids(n));
  }
  return [...out.values()];
}
function allLits(root) {
  const seen = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set(), stack = [root];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.t === "lit") ids.add(n.id);
    stack.push(...kids(n));
  }
  return ids;
}
function textSource(n) {
  const p = flat(n);
  if (p.length !== 1) return null;
  n = p[0];
  return n.t === "lit" ? n : n.t === "sub" ? textSource(n.src) : null;
}
function plan(root, leaf) {
  const dep = /* @__PURE__ */ new Map(), order = [], stack = [[root, 0]];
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
  const val = /* @__PURE__ */ new Map();
  const run2 = (x) => {
    const g = (n) => n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id ? x : val.has(n) ? val.get(n) : n.v;
    for (const n of order) {
      let v;
      if (n.t === "op") v = n.args.length === 2 ? OPS[n.op](g(n.args[0]), g(n.args[1])) : OPS[n.op](...n.args.map(g));
      else if (n.t === "cat") v = n.parts.map(g).join("");
      else if (n.t === "fmt") v = n.f(g(n.num));
      else if (n.t === "parse") v = n.f(g(n.str));
      else if (n.t === "sub") v = g(n.src).slice(n.s, n.e);
      else v = n.f(g(n.src));
      val.set(n, v);
    }
    const r = g(root);
    return r;
  };
  return { run: run2, dep, isDep: (n) => dep.get(n) === true };
}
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
  cbrt: (t) => t ** 3,
  exp: (t) => Math.log(t),
  log: (t) => Math.exp(t),
  log2: (t) => 2 ** t,
  log10: (t) => 10 ** t,
  max: (t) => t,
  min: (t) => t
};
function algebra(root, leaf, p, target) {
  let n = root, t = target;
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
  const unit = Math.max(Math.abs(x0), 1e-3);
  let L = x0, hL = h0, R = x0, hR = h0;
  for (let k = 0; k < 90; k++) {
    const s = unit * 0.01 * 1.35 ** k;
    for (const dir of x0 >= 0 ? [1, -1] : [-1, 1]) {
      const x = x0 + dir * s, hx = h(x);
      if (hx === 0) return x;
      const prev = dir > 0 ? hR : hL, px = dir > 0 ? R : L;
      if (Number.isFinite(hx) && Number.isFinite(prev) && hx * prev < 0) {
        let a = px, b = x, ha = prev;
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
      }
      if (dir > 0) {
        R = x;
        hR = hx;
      } else {
        L = x;
        hL = hx;
      }
    }
  }
  return NaN;
}
function shortest(x, accept) {
  if (!Number.isFinite(x)) return null;
  if (x === 0) return accept(0) ? 0 : null;
  const e = Math.floor(Math.log10(Math.abs(x)));
  for (let k = 1; k <= 17; k++) {
    const c = Number(x.toPrecision(k)), step = 10 ** (e - k + 1);
    const near = [c, Number((c + step).toPrecision(k)), Number((c - step).toPrecision(k))].sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
    for (const y of near) if (accept(y)) return y === 0 ? 0 : y;
  }
  return accept(x) ? x : null;
}
function solveLeaf(root, leaf, target, accept) {
  const p = plan(root, leaf);
  if (!p.isDep(root) && root !== leaf) return null;
  const ok = (x) => {
    const v = p.run(x);
    return typeof v === "number" ? Number.isFinite(v) && accept(v) : accept(v);
  };
  for (const get of [() => algebra(root, leaf, p, target), () => search(p.run, leaf.v, target)]) {
    const x = get(), y = shortest(x, ok);
    if (y !== null) return y;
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
function textGoals(n, text) {
  if (n.v === text) return [];
  switch (n.t) {
    case "lit":
      return typeof n.v === "string" ? [{ lit: n, text }] : [];
    case "sub":
      return textGoals(n.src, n.src.v.slice(0, n.s) + text + n.src.v.slice(n.e));
    case "case": {
      const d = diff(n.v, text), s = n.src.v;
      return textGoals(n.src, s.slice(0, d.s) + d.mid + s.slice(d.e));
    }
    case "pad": {
      const x = n.side === "padStart" && text.startsWith(n.pad[0]) ? text.replace(new RegExp("^" + n.pad[0].replace(/\W/g, "\\$&") + "+(?=.)"), "") : n.side === "padEnd" ? text.slice(0, text.length - n.pad.length) : text;
      return textGoals(n.src, x);
    }
    case "fmt": {
      let v = human(text);
      if (Number.isNaN(v)) return [];
      const now = human(n.v), scale = now && n.num.v ? now / n.num.v : 1;
      if (Math.abs(scale - 100) < 2) v = Number((v / 100).toPrecision(15));
      const want = n.f(v) === text ? text : n.f(v);
      return [{ num: n.num, target: v, accept: (x) => n.f(x) === want }];
    }
    case "cat": {
      const parts = flat(n), d = diff(n.v, text), out = [];
      let at2 = 0;
      for (const p of parts) {
        const a = at2, b = at2 + p.v.length;
        at2 = b;
        if (a > d.s || b < d.e) continue;
        out.push(...textGoals(p, text.slice(a, text.length - (n.v.length - b))));
      }
      return out.length ? out : joined(parts, n.v, text, d);
    }
  }
  return [];
}
function replay(root, leaf, x) {
  const p = plan(root, leaf);
  return root === leaf ? x : p.isDep(root) ? p.run(x) : root.v;
}
function moves(root, leaf, x) {
  const p = plan(root, leaf);
  return p.isDep(root) && p.run(x) !== root.v || root === leaf;
}
function depth(root, leaf) {
  let level = [root], d = 0;
  const seen = new Set(level);
  while (level.length) {
    const next = [];
    for (const n of level) {
      if (n === leaf || n.t === "lit" && n.id === leaf.id) return d;
      for (const k of kids(n)) if (!seen.has(k)) {
        seen.add(k);
        next.push(k);
      }
    }
    level = next;
    d++;
  }
  return d;
}
function joined(parts, whole, text, d) {
  const home = (n) => {
    if (n.t === "case") {
      const h = home(n.src);
      return h && { ...h, up: n };
    }
    if (n.t === "sub") {
      const h = home(n.src);
      return h && !h.up ? { lit: h.lit, s: h.s + n.s, e: h.s + n.e } : null;
    }
    return n.t === "lit" && typeof n.v === "string" ? { lit: n, s: 0, e: n.v.length } : null;
  };
  let at2 = 0, first = -1, last = -1;
  const starts = parts.map((p) => {
    const x = at2;
    at2 += p.v.length;
    return x;
  });
  parts.forEach((p, i2) => {
    if (starts[i2] + p.v.length > d.s && starts[i2] < Math.max(d.e, d.s + 1)) {
      if (first < 0) first = i2;
      last = i2;
    }
  });
  if (first < 0) return [];
  for (const [i2, j] of [[first, last], [Math.max(first - 1, 0), last]]) {
    const homes2 = parts.slice(i2, j + 1).map(home);
    if (homes2.length < 2 || homes2.some((h, k) => !h || h.lit !== homes2[0].lit || k && h.s !== homes2[k - 1].e)) continue;
    const lit = homes2[0].lit, end = homes2[homes2.length - 1].e;
    let now = text.slice(starts[i2], text.length - (whole.length - starts[j] - parts[j].v.length));
    const n = homes2[0].e - homes2[0].s;
    if (homes2[0].up && homes2[0].up.v !== homes2[0].up.src.v) now = homes2[0].up.v === homes2[0].up.v.toUpperCase() ? now.slice(0, n).toLowerCase() + now.slice(n) : now.slice(0, n).toUpperCase() + now.slice(n);
    return [{ lit, text: lit.v.slice(0, homes2[0].s) + now + lit.v.slice(end) }];
  }
  return [];
}
var KNOWN = new Set(Object.getOwnPropertyNames(Math).map((k) => Math[k]).filter((v) => typeof v === "number"));
function unwritten(root) {
  const seen = /* @__PURE__ */ new Set(), stack = [root];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    if (n.t === "op" && n.args.some((a) => a.t === "k" && typeof a.v === "number" && !KNOWN.has(a.v))) return true;
    stack.push(...kids(n));
  }
  return false;
}

// src/choose.js
var ROLE = { data: 0, setting: 0.35, named: 0.8, arg: 0.8, formula: 3.6, seed: 6 };
var digits = (x) => String(Math.abs(x)).replace(/e.*/, "").replace(".", "").replace(/^0+|0+$/g, "").length;
var spread = (c) => 0.4 * Math.log2(Math.max(c.reach, 1));
var rough = (c) => Math.abs(c.from) < 10 ? 0 : (Number.isInteger(c.from) && !Number.isInteger(c.to) ? 1.5 : 0) + 0.3 * Math.min(Math.max(digits(c.to) - Math.max(digits(c.from), 2), 0), 5);
function score(c) {
  if (c.kind === "text") return 0;
  const { from, to, role } = c;
  let s = ROLE[role] ?? 1;
  if (Number.isInteger(from) && !Number.isInteger(to)) s += 1.5;
  s += 0.3 * Math.min(Math.max(digits(to) - Math.max(digits(from), 2), 0), 5);
  s += spread(c);
  s += 0.35 * Math.log2(1 + (c.depth || 0));
  s += from === 0 ? role === "data" ? 0.5 : 3 : to === 0 || Math.sign(from) !== Math.sign(to) ? 2 : Math.min(Math.abs(Math.log(to / from)), 3);
  return s;
}
function rank(list2) {
  for (const c of list2) c.score = score(c);
  return list2.sort((a, b) => Math.abs(a.score - b.score) > 1e-9 ? a.score - b.score : Math.abs(b.from) - Math.abs(a.from) || a.start - b.start);
}

// src/explain.js
var isPrim = (x) => typeof x === "number" || typeof x === "string" || typeof x === "boolean";
var isNative = (f) => {
  try {
    return /\[native code\]/.test(Function.prototype.toString.call(f));
  } catch {
    return false;
  }
};
var AP = Array.prototype;
var PASS = /* @__PURE__ */ new Set([AP.pop, AP.shift, AP.find, AP.findLast, AP.at, AP.reduce, AP.reduceRight, AP.join, Map.prototype.get, WeakMap.prototype.get, Reflect.get, Reflect.apply, Function.prototype.call, Function.prototype.apply, Object.prototype.valueOf]);
var NAMES = /* @__PURE__ */ new Set([Object.keys, Object.getOwnPropertyNames, Reflect.ownKeys]);
var BUILTIN = [RegExp, Map, Set, ArrayBuffer, DataView, Date, Error, Promise, Function];
var origin = (v, o) => Object.assign(new N("origin", v), { o });
var plainObj = (x) => x !== null && typeof x === "object" && (Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype);
function label(v, o, seen = /* @__PURE__ */ new Map()) {
  if (isPrim(v)) return origin(v, o);
  if (!plainObj(v)) return v;
  if (seen.has(v)) return seen.get(v);
  const copy = Array.isArray(v) ? [] : {};
  seen.set(v, copy);
  for (const k of Object.keys(v)) copy[k] = label(v[k], o, seen);
  return copy;
}
function addLabels({ rt, ours, special }, { sites, marks, force }) {
  const base = { ...rt }, dates = /* @__PURE__ */ new WeakMap(), choices = /* @__PURE__ */ new Map();
  let cur = null;
  const mark = (m) => m === void 0 ? cur : marks[m];
  const loose = (x) => isPrim(x);
  const known = (x) => x instanceof N || plainObj(x) && deep(x) !== x;
  const decide = (key, at2, val) => {
    let c = choices.get(key);
    if (!c) choices.set(key, c = { at: at2, seq: [] });
    const f = force?.get(key);
    if (f && c.seq.length < f.length) val = f[c.seq.length];
    c.seq.push(val);
    return val;
  };
  const dated = (x, hint) => x instanceof Date && dates.has(x) ? origin(hint === "number" ? +x : String(x), dates.get(x)) : x;
  function called(r, f, self, a, at2) {
    if (typeof f !== "function" || ours(f) || PASS.has(f)) return r;
    if (NAMES.has(f) && Array.isArray(r)) return r.map((x) => typeof x === "string" ? origin(x, { kind: "name", at: at2 }) : x);
    if (f === Object.entries) {
      for (const e of r) if (loose(e[0])) e[0] = origin(e[0], { kind: "name", at: at2 });
      return r;
    }
    const all = [self, ...a], date = all.find((x) => x instanceof Date && dates.has(x));
    if (loose(r)) {
      if (f === Math.random || f.name === "randomUUID") return origin(r, { kind: "random", at: at2 });
      if (f === Date.now || f === Date || f.name === "now" && isNative(f)) return origin(r, { kind: "date", now: true, at: at2 });
      if (date) return origin(r, dates.get(date));
      if (f === AP.push || f === AP.unshift) return origin(r, { kind: "count", at: at2, of: null });
      if (!isNative(f)) return special.has(f) ? r : origin(r, { kind: "outside", at: at2 });
      if (typeof r === "boolean" && (Array.isArray(self) || all.some(known) || self instanceof Set || self instanceof Map)) return origin(r, { kind: "comparison", at: at2 });
      return all.some(known) || Array.isArray(self) ? origin(r, { kind: "lost", at: at2 }) : r;
    }
    if (plainObj(r) && !special.has(f) && isNative(f) && all.some(known)) {
      const o = { kind: "lost", at: at2 }, seen = /* @__PURE__ */ new Set();
      (function go(x) {
        if (seen.has(x)) return;
        seen.add(x);
        for (const k of Object.keys(x)) {
          if (loose(x[k])) x[k] = origin(x[k], o);
          else if (plainObj(x[k])) go(x[k]);
        }
      })(r);
    }
    return r;
  }
  function* marked(x, at2) {
    const tag = Object.prototype.toString.call(x), set = tag.includes("Set"), o = { kind: "lost", at: at2, via: set ? "set" : "map" };
    for (const e of x) {
      if (loose(e)) yield origin(e, o);
      else if (!set && Array.isArray(e) && loose(e[0])) yield [origin(e[0], o), ...e.slice(1)];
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
  const during = (at2, go) => {
    const old = cur;
    cur = at2;
    try {
      return go();
    } finally {
      cur = old;
    }
  };
  Object.assign(rt, {
    t(x, m) {
      const v = !!u(x);
      return m === void 0 ? v : decide("m" + m, marks[m], v);
    },
    not: (x, m) => origin(!u(x), { kind: "comparison", at: marks[m] }),
    fixed: (v, m, c, was) => origin(v, c === void 0 ? { kind: "fixed", at: marks[m] } : { kind: "branch", at: marks[c], was }),
    name: (v, m) => origin(v, { kind: "name", at: marks[m] }),
    B(o, a, b, m) {
      if (m === void 0) {
        const h = o === "+" ? "string" : "number";
        return base.B(o, dated(a, h), dated(b, h));
      }
      return origin(decide("m" + m, marks[m], base.B(o, a, b)), { kind: "comparison", at: marks[m] });
    },
    U: (o, a) => base.U(o, dated(a, "number")),
    T: (ids, xs) => base.T(ids, xs.map((x) => dated(x, "string"))),
    get(o, k, m) {
      const r = base.get(o, k), v = u(o), name = u(k);
      if (m === void 0 || !loose(r) || v == null) return r;
      const at2 = marks[m];
      if (name === "length" && (typeof v === "string" || Array.isArray(v) || ArrayBuffer.isView(v))) return origin(r, { kind: "count", at: at2, letters: typeof v === "string" });
      if (name === "size" && (v instanceof Map || v instanceof Set)) return origin(r, { kind: "count", at: at2 });
      if (v === Math) return origin(r, { kind: "fixed", at: at2 });
      return (typeof v === "object" || typeof v === "function") && hostGetter(v, name) ? origin(r, { kind: "outside", at: at2 }) : r;
    },
    it: (x, m) => /^\[object (Set|Map)( Iterator)?\]$/.test(Object.prototype.toString.call(x)) ? marked(x, mark(m)) : base.it(x),
    call: (f, a, s) => during(sites[s], () => called(base.call(f, a, s), f, void 0, a, sites[s])),
    callm(o, k, a, s) {
      return during(sites[s], () => {
        const v = u(o), f = v?.[u(k)];
        if ((f === AP.filter || f === AP.some || f === AP.every || f === AP.find) && typeof a[0] === "function") {
          const g = a[0];
          a = [function(...x) {
            return decide("s" + s, sites[s], !!u(rt.sup(g, this, x)));
          }, ...a.slice(1)];
        }
        const r = base.callm(o, k, a, s);
        if (r instanceof N && r.t === "op" && (f === Math.max || f === Math.min)) {
          r.at = sites[s];
          return r;
        }
        return called(r, f, o, a, sites[s]);
      });
    },
    new(C, a, m) {
      const x = during(mark(m), () => base.new(C, a));
      if (C === Date) dates.set(x, { kind: "date", now: !a.length, at: mark(m) });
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
    stack.push(...kids2(x));
  }
  return true;
}
var kids2 = (n) => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean);
function find(root, want) {
  const seen = /* @__PURE__ */ new Set(), stack = [root], out = [];
  while (stack.length) {
    const x = stack.pop();
    if (seen.has(x)) continue;
    seen.add(x);
    if (want(x)) out.push(x);
    stack.push(...[...kids2(x)].reverse());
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
function place(source, at2) {
  return { line: source.slice(0, at2.start).split("\n").length, start: at2.start, end: at2.end, text: source.slice(at2.start, at2.end) };
}
var and = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
var nameLit = (source, l) => `${l.label ? snippet(l.label) : snippet(l.raw)} (line ${place(source, l).line})`;
function sayOrigin(source, o, direct) {
  const w = o.at && place(source, o.at), code = w && snippet(w.text), on = w ? ` (line ${w.line})` : "";
  const is = direct ? "This is" : "This is worked out from";
  let reason;
  if (!w) return null;
  switch (o.kind) {
    case "count": {
      const of = o.at.of ? snippet(source.slice(...o.at.of)) : null;
      reason = !of ? `${is} a count, given back by ${code}${on}. It changes when there are more or fewer of them.` : o.letters ? `${is} the number of letters in ${of}${on}. To change it, change that text.` : `${is} a count of ${of}${on}. It changes when there are more or fewer of them.`;
      break;
    }
    case "comparison":
      reason = `${is} the yes/no answer to ${code}${on}, so there is no single number to change.`;
      break;
    case "branch":
      reason = `This shows because ${code}${on} was ${o.was ? "true" : "false"}. Change what goes into that check instead.`;
      break;
    case "fixed":
      reason = /^(true|false)$/.test(w.text) ? `${is} the word ${code}${on}. Backwrite changes numbers and text, not true or false.` : `${is} ${code}${on}, which is always the same.`;
      break;
    case "date":
      reason = o.now ? `This comes from the current date and time, ${code}${on}, not from a number in your code.` : `This comes from a date, ${code}${on}. Backwrite can't work backwards through dates.`;
      break;
    case "random":
      reason = `This comes from a random number, ${code}${on}, so there is nothing in your code to change.`;
      break;
    case "name":
      reason = `This is a name inside an object, read by ${code}${on}. Backwrite changes values, not names.`;
      break;
    case "outside":
      reason = `This comes from ${code}${on}, which gets it from outside your code.`;
      break;
    case "lost":
      reason = o.via ? `This comes out of ${code}${on}, which is a ${o.via === "set" ? "Set" : "Map"}. Backwrite can't work backwards through ${o.via === "set" ? "a Set" : "the keys of a Map"}.` : `This comes out of ${code}${on}. Backwrite can't work backwards through that.`;
      break;
  }
  return { kind: o.kind, reason, where: w };
}
function why(source, node, value, { lits, locked, goal, only, dates, raw }) {
  if (!(node instanceof N)) return raw instanceof Date && dates.has(raw) ? sayOrigin(source, dates.get(raw), true) : null;
  let parts = [node], wanted = [value];
  if (typeof node.v === "string" && value !== void 0 && !goal) {
    const text = String(value), d = diff(node.v, text), all = flat(node);
    let at2 = 0;
    parts = [];
    wanted = [];
    for (const p of all) {
      const a = at2, b = at2 += p.v.length;
      if (a <= d.s && b >= d.e) {
        parts.push(p);
        wanted.push(text.slice(a, text.length - (node.v.length - b)));
      }
    }
    if (!parts.length && all.length > 1) return { kind: "several", reason: "That changes more than one part of this at once. Try changing one part at a time." };
  } else if (typeof node.v === "string" && !goal) parts = flat(node);
  for (const p of parts) {
    if (allLits(p).size) continue;
    const o = find(p, (x) => x.t === "origin")[0];
    if (o) {
      const top = p.t === "fmt" ? p.num : p;
      const r = sayOrigin(source, o.o, top === o);
      if (r) return r;
    }
  }
  if (value === void 0 && !goal) return null;
  for (const [i2, p] of parts.entries()) {
    if (goal || !(typeof p.v === "number" || p.t === "fmt") || typeof wanted[i2] === "number" || !Number.isNaN(human(wanted[i2]))) continue;
    const from = [...allLits(p)].map((i3) => lits[i3]);
    const one = from.length === 1 ? from[0] : null;
    return { kind: "number", reason: `This is a number${one ? `, from ${nameLit(source, one)}` : ""}, so it needs a number.`, ...one ? { where: place(source, one) } : {} };
  }
  const goals = goal ? [goal] : parts.map((p, i2) => {
    const num2 = p.t === "fmt" ? p.num : typeof p.v === "number" ? p : null;
    if (!num2) return null;
    const t = typeof wanted[i2] === "number" ? wanted[i2] : human(wanted[i2]);
    return p.t === "fmt" ? { num: num2, target: t, accept: (x) => p.f(x) === p.f(t) } : { num: num2, target: t, accept: (x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)) };
  }).filter(Boolean);
  return inTheWay(source, goals, { lits, locked, only });
}
function inTheWay(source, goals, { lits, locked, only }) {
  const until = Date.now() + 400;
  const can = (g) => leaves(g.num).some((l) => Date.now() < until && (only === void 0 || l.id === only) && !(l.t === "lit" && locked?.(lits[l.id])) && solveLeaf(g.num, l, g.target, g.accept) !== null);
  for (const g of goals) for (const m of find(g.num, (x) => x.t === "op" && x.at && (x.op === "max" || x.op === "min")).slice(0, 40)) {
    const w = place(source, m.at), code = `${snippet(w.text)} (line ${w.line})`, args = m.args;
    let free = false;
    m.t = "k";
    m.args = void 0;
    try {
      free = can(g);
    } finally {
      m.t = "op";
      m.args = args;
    }
    if (free) return { kind: "limit", where: w, reason: `This is measured against ${code}, which moves along with it, so it can't get there.` };
    const order = args.length < 2 ? [] : args.map((_, i2) => i2).sort((a, b) => (args[b].v === m.v) - (args[a].v === m.v));
    for (const i2 of order) {
      if (Date.now() > until) break;
      m.args = [args[i2]];
      try {
        free = can(g);
      } finally {
        m.args = args;
      }
      if (!free) continue;
      const cap = OPS[m.op](...args.filter((_, j) => j !== i2).map((a) => a.v));
      return { kind: "limit", where: w, reason: `${code} stops this from getting there: it never goes ${m.op === "min" ? "above" : "below"} ${Number(cap.toPrecision(6))}.` };
    }
  }
  return null;
}
function flipped(source, change2, before, after, again, works) {
  const cands = [];
  for (const [k, c] of before.choices) {
    const b = after.choices.get(k)?.seq || [], i2 = c.seq.findIndex((x, i3) => i3 < b.length && x !== b[i3]);
    if (i2 >= 0) cands.push({ k, at: c.at, was: c.seq[i2], seq: c.seq });
  }
  cands.sort((a, b) => a.at.end - a.at.start - (b.at.end - b.at.start));
  for (const c of cands.slice(0, 6)) {
    if (!works(again(/* @__PURE__ */ new Map([[c.k, c.seq]])))) continue;
    const w = place(source, c.at);
    return { kind: "branch", where: w, reason: `Changing ${nameLit(source, change2)} would get there, but then ${snippet(w.text)} (line ${w.line}) turns ${c.was ? "false" : "true"} and different code runs.` };
  }
  return null;
}
function lockedReason(source, found) {
  const list2 = [...new Map(found.map((l) => [l.id, l])).values()].sort((a, b) => a.start - b.start);
  return { kind: "locked", where: place(source, list2[0]), reason: `Everything that could change this is locked: ${and(list2.slice(0, 3).map((l) => nameLit(source, l)))}${list2.length > 3 ? ` and ${list2.length - 3} more` : ""}.` };
}

// src/core.js
var same = (a, b) => Object.is(a, b) || a === b;
var show = (v) => typeof v === "string" ? v : typeof v === "object" && v !== null ? safeJson(v) : String(v);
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
function writeNumber(x, lit) {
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
var splice = (src, e) => src.slice(0, e.start) + e.text + src.slice(e.end);
function editFor(leaf, x, lits) {
  if (leaf.t === "lit") {
    const lit2 = lits[leaf.id];
    return { lit: lit2, start: lit2.start, end: lit2.end, text: writeNumber(x, lit2), from: leaf.v, to: x, kind: "number" };
  }
  const goal = textGoals(leaf.str, leaf.str.v.replace(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i, () => String(x)))[0];
  if (!goal || !goal.lit) return null;
  const lit = lits[goal.lit.id];
  return { lit, start: lit.start, end: lit.end, text: writeText(goal.text, lit), from: leaf.v, to: x, kind: "number", inText: true };
}
function execute(source, code, names, values, rt) {
  const f = new Function(...rt ? ["__t"] : [], ...names, "return (function () {" + code + "\n}).call(this)");
  return f.call(void 0, ...rt ? [rt] : [], ...values);
}
function plainRun(source, opts) {
  const env = opts.plainGlobals ? opts.plainGlobals() : { ...opts.globals || {} };
  const logs = [];
  let seed = 49734321;
  const now = opts.now ?? 17672256e5;
  const math = Object.create(Math, { random: { value: () => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  } } });
  for (const k of Object.getOwnPropertyNames(Math)) if (k !== "random") Object.defineProperty(math, k, { value: Math[k] });
  const D = new Proxy(Date, { construct: (T2, a) => a.length ? new T2(...a) : new T2(now), get: (T2, k) => k === "now" ? () => now : Reflect.get(T2, k) });
  const con = new Proxy(console, { get: (c, k) => ["log", "info", "warn", "error", "debug"].includes(k) ? (...a) => {
    logs.push(...a.map(show));
  } : c[k] });
  const quiet = () => 0;
  const all = { console: con, Math: math, Date: D, setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet, ...env };
  delete all.__html;
  let value, error = null;
  const G = opts.window, ready = [], listen = (type, f) => {
    if (/^(DOMContentLoaded|load|pageshow)$/.test(type)) ready.push([type, f]);
  };
  const own = G && Object.getOwnPropertyDescriptor(G, "addEventListener"), onload = G?.onload;
  if (G) {
    G.addEventListener = listen;
    G.onload = null;
    if (env.document) env.document.addEventListener = listen;
  }
  try {
    value = execute(source, source.replace(/^#!/, "//"), Object.keys(all), Object.values(all));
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
    error = e;
  } finally {
    if (G) {
      if (own) Object.defineProperty(G, "addEventListener", own);
      else delete G.addEventListener;
      G.onload = onload;
    }
  }
  return { value: show(value), logs, error: error && String(error.message), html: env.__html?.() };
}
var Program = class _Program {
  constructor(source, opts) {
    this.source = source;
    this.opts = opts;
    this.error = null;
    this.logs = [];
    const x = opts.explain, c = compile(source, !!x);
    this.lits = c.lits;
    this.code = c.code;
    this.ast = c.ast;
    opts.reset?.();
    const env = x ? x.globals(c.ast) : opts.globals || {};
    const r = createRuntime(c.lits, { carries: x && ((n) => n instanceof N && !onlyLabels(n)), source, sites: c.sites, maxLoops: opts.maxLoops, now: opts.now, window: opts.window, onLog: (k, a) => {
      this.logs.push(...a.map(show));
      if (opts.console) (opts.console[k] || opts.console.log)(...a);
    } });
    this.outputs = r.outputs;
    this.blind = r.blind;
    this.dispose = r.dispose;
    if (x) Object.assign(this, addLabels(r, { sites: c.sites, marks: c.marks, force: x.force }));
    const G = opts.window, onload = G?.onload;
    try {
      if (G) G.onload = null;
      const v = execute(source, c.code, Object.keys(env), Object.values(env), r.rt);
      r.start(G?.onload);
      this.traced = v;
      this.value = deep(v);
      this.#returned(v, "return", r.record);
    } catch (e) {
      this.error = e;
    } finally {
      if (G) G.onload = onload;
    }
    this.syncHtml = opts.html?.();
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
  mismatch() {
    if (this.opts.verify === false || this.opts.skipCheck?.(this.source)) return null;
    const p = plainRun(this.source, this.opts);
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
  /** How many outputs really move if this number changes. */
  #reach(c) {
    const id = c.lit.id, outs = [...this.outputs.values()].filter((o) => o.node);
    if (c.leaf && c.leaf.t === "lit" && outs.length <= 400) return outs.filter((o) => moves(o.node, c.leaf, c.to)).length;
    if (!this.reach) {
      this.reach = /* @__PURE__ */ new Map();
      for (const o of this.outputs.values()) if (o.node) for (const i2 of allLits(o.node)) this.reach.set(i2, (this.reach.get(i2) || 0) + 1);
    }
    return this.reach.get(id) || 1;
  }
  /** Every way this output could become `value`, best first. */
  options(target, value) {
    const out = this.find(target);
    if (!out || !out.node) return { goals: [], list: [], out };
    const n = out.node;
    let goals;
    if (typeof n.v === "number") {
      const t = typeof value === "number" ? value : human(value);
      if (Number.isNaN(t)) return { goals: [], list: [], out, reason: "This output is a number, so it needs a number.", kind: "number" };
      goals = [{ num: n, target: t, accept: (x) => x === t }, { num: n, target: t, accept: (x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)), loose: true }];
    } else goals = textGoals(n, String(value));
    const found = this.solve(goals, n);
    if (found.counted) return { goals, out, list: [], reason: "This number comes from a counting loop, so there is no single value to change.", kind: "formula" };
    if (found.list.length && found.list.every((c) => c.kind === "number" && (c.role === "formula" || c.role === "seed")) && goals.some((g) => g.num && unwritten(g.num)))
      return { goals, out, list: [], reason: "This is worked out from a count or another value that is not written in your code. Only the formula could change, and that would make it wrong.", kind: "formula" };
    return { goals, out, ...found };
  }
  /** Rank every literal change that meets one of these goals. */
  solve(goals, root) {
    const list2 = [], seen = /* @__PURE__ */ new Set();
    for (const g of goals) {
      if (g.lit) {
        const lit = this.lits[g.lit.id];
        const text = lit.kind !== "tpl" && lit.raw.slice(1, -1) === lit.value && !/[\\\n\r"'`]/.test(g.text) ? lit.raw[0] + g.text + lit.raw[0] : writeText(g.text, lit);
        list2.push({ lit, start: lit.start, end: lit.end, text, from: lit.value, to: g.text, kind: "text" });
        continue;
      }
      for (const leaf of leaves(g.num)) {
        const id = leaf.t === "lit" ? leaf.id : leaf;
        if (seen.has(id)) continue;
        const x = solveLeaf(g.num, leaf, g.target, g.accept);
        if (x === null || x === leaf.v) continue;
        const e = editFor(leaf, x, this.lits);
        if (e) {
          seen.add(id);
          list2.push({ ...e, leaf });
        }
      }
    }
    const locked = this.opts.locked || (() => false);
    const counted = list2.length > 0 && list2.every((c) => c.lit.role === "loop");
    for (let i2 = list2.length; i2--; ) if (list2[i2].lit.role === "loop") list2.splice(i2, 1);
    const free = list2.filter((c) => !locked(c.lit));
    for (const c of free) Object.assign(c, { role: c.inText ? /[<>{:=]/.test(c.lit.value) && c.lit.kind === "tpl" ? "formula" : "data" : c.lit.role, label: c.lit.label, reach: this.#reach(c), depth: c.leaf ? depth(root, c.leaf) : 0, before: c.lit.raw });
    return { list: [...rank(free.filter((c) => c.kind === "number")), ...free.filter((c) => c.kind === "text")], counted, lockedOut: list2.length > free.length ? list2.filter((c) => locked(c.lit)).map((c) => c.lit) : null };
  }
  /** What was asked for, as it will be displayed. */
  #matches(out, value) {
    if (!out) return false;
    const v = out.value;
    if (typeof v === "number") {
      const t = typeof value === "number" ? value : human(value);
      return Math.abs(v - t) <= 1e-12 * Math.max(1, Math.abs(t));
    }
    if (v === String(value)) return true;
    const left = out.node ? textGoals(out.node, String(value)) : [];
    return left.length > 0 && left.every((g) => g.num && g.accept(g.num.v));
  }
  // ---- saying why not ----
  /** The same program run off to one side with labels on. Null when that isn't safe or doesn't work. */
  #labelled(source = this.source, force) {
    const o = this.opts;
    if (o.verify === false || o.noExplain?.(source)) return null;
    if (!force && source === this.source && this.explained !== void 0) return this.explained;
    const quiet = () => 0;
    const globals = (ast) => {
      const env = { setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet, ...o.plainGlobals ? o.plainGlobals() : {} };
      delete env.__html;
      if (!o.plainGlobals) for (const [k, v] of Object.entries(o.globals || {})) {
        const at2 = firstUse(ast, k);
        env[k] = at2 ? label(v, { kind: "outside", at: at2 }) : v;
      }
      return env;
    };
    let p = null;
    try {
      p = new _Program(source, { ...o, explain: { force, globals }, reset: void 0, html: void 0, console: void 0 });
      p.dispose();
    } catch {
    }
    if (!force && source === this.source) this.explained = p;
    return p;
  }
  /** Why this output can't become `value` (or can't change at all, without one). Null when the cause isn't known. */
  why(target, value) {
    return attempt(() => this.#why(target, value));
  }
  #why(target, value) {
    const p = this.#labelled(), out = this.find(target), key = out ? out.key : target, e = p?.find(key);
    if (!e || out && (e.kind !== out.kind || show(e.value) !== show(out.value))) return null;
    return why(this.source, e.node, value, { lits: this.lits, locked: this.opts.locked, dates: p.dates, raw: e.value });
  }
  #cause(kind, target, value) {
    const because = this.why(target, value);
    return kind !== "formula" || ["count", "date", "random", "lost", "outside", "comparison"].includes(because?.kind) ? because : null;
  }
  /** The same for a dragged shape: `build` finds the number to move in a program, `to` says where it should go, `lit` is the number being changed. */
  whyMove(build, to, tol, lit) {
    return attempt(() => this.#whyMove(build, to, tol, lit));
  }
  #whyMove(build, to, tol, lit) {
    const p = this.#labelled(), n = p && build(p), own = build(this);
    if (!(n instanceof N) || typeof n.v !== "number" || u(own) !== n.v) return null;
    const target = to(n.v), goal = { num: n, target, accept: (x) => Math.abs(x - target) <= tol }, { list: list2, lockedOut } = this.solve([goal], n);
    if (!list2.length && lockedOut) return lockedReason(this.source, lockedOut);
    const c = lit && list2.find((c2) => c2.lit.id === lit.id);
    if (c) return this.#flip(c, (q) => Math.abs(u(build(q)) - target) <= tol * 1.5);
    const fake = list2.length > 0 && list2.every((c2) => c2.role === "formula" || c2.role === "seed") && unwritten(own);
    if (fake) {
      const because = why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal });
      return because && because.kind !== "none" && because.kind !== "unknown" ? because : { kind: "formula", reason: "This is worked out from a count or another value that is not written in your code, so there is no number here to drag." };
    }
    if (list2.length && !lit) return null;
    return why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, only: lit?.id });
  }
  #flip(c, works) {
    const src = splice(this.source, c), a = this.#labelled(), b = a && this.#labelled(src);
    return b ? flipped(this.source, c.lit, a, b, (force) => this.#labelled(src, force), (q) => !!q && !q.error && works(q)) : null;
  }
  rerun(source) {
    this.dispose();
    return run(source, this.opts);
  }
  /**
   * Make an output read `value` by rewriting the source.
   * Returns { ok, source, program, change, choices, also } or { ok:false, reason }.
   */
  edit(target, value, { pick } = {}) {
    const out = this.find(target);
    if (!out) return this.#no(this.why(target, value) || { kind: "gone", reason: "That output no longer exists." });
    if (same(out.value, value) || show(out.value) === String(value)) return { ok: true, unchanged: true, source: this.source, program: this, choices: [], also: [] };
    const unknown = { kind: "unknown", reason: typeof out.value === "boolean" ? "This is a yes/no answer, so there is no single number to change." : "This did not come from a number or text in your code that Backwrite can find." };
    if (!out.node) return this.#no(this.why(target, value) || unknown);
    const { list: list2, reason, kind, lockedOut } = this.options(target, value);
    if (!list2.length) return this.#no(lockedOut ? lockedReason(this.source, lockedOut) : this.#cause(kind, target, value) || (reason ? { reason, kind } : out.blind ? unknown : { kind: "none", reason: "No single number or text in your code can make this say that." }));
    const mode = this.opts.choose;
    if (mode === "ask" && pick === void 0 && list2.length > 1) return { ok: false, ask: true, reason: "More than one change would work. Pick one.", choices: list2, source: this.source, program: this };
    const tries = pick !== void 0 ? [list2[pick]] : typeof mode === "function" ? [mode(list2)].filter(Boolean) : list2.slice(0, 8);
    const before = this.#snapshot();
    let why2 = "";
    for (const c of tries) {
      let edit = c, p, ok = false, key = out.key;
      for (let round = 0; round < 4 && edit; round++) {
        const source = splice(round ? p.source : this.source, edit);
        try {
          p = (round ? p : this).rerun(source);
        } catch {
          break;
        }
        if (p.error) break;
        const now = p.find(out.key);
        if (this.#matches(now, value)) {
          ok = true;
          break;
        }
        const elsewhere = [...p.outputs.values()].find((o) => o.site === out.site && o.kind === out.kind && o.key !== key && this.#matches(o, value) && allLits(o.node).has(c.lit.id));
        if (elsewhere) {
          ok = true;
          key = elsewhere.key;
          break;
        }
        edit = now?.node && c.leaf?.t === "lit" ? p.options(out.key, value).list.find((o) => o.lit.id === c.lit.id) : null;
      }
      if (!ok) continue;
      const bad = p.mismatch();
      if (bad) {
        why2 = "Refused: tracing this program changes how it behaves (" + bad + ").";
        continue;
      }
      const lit = p.lits[c.lit.id], after = p.#snapshot();
      const also = [...after].filter(([k, v]) => k !== key && before.has(k) && before.get(k) !== v).map(([k, v]) => ({ key: k, from: before.get(k), to: v }));
      const close = list2.filter((o) => o !== c && o.score !== void 0 && c.score !== void 0 && Math.abs(o.score - c.score) < 0.5).length > 0;
      return { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw }, choices: list2, chosen: list2.indexOf(c), close, also, key, moved: key !== out.key };
    }
    let because = null;
    for (const c of why2 ? [] : tries.slice(0, 3)) if (because = attempt(() => this.#flip(c, (q) => this.#matches(q.find(out.key), value)))) break;
    const back = this.rerun(this.source);
    if (because) return { ok: false, ...because, source: this.source, program: back };
    return { ok: false, kind: why2 ? "unsafe" : "moved", reason: why2 || "Changing the code to do that would also move something this output depends on, so it cannot reach that value.", source: this.source, program: back };
  }
  #no(because) {
    return { ok: false, ...because, source: this.source, program: this };
  }
  #snapshot() {
    return new Map([...this.outputs].map(([k, o]) => [k, show(o.value)]));
  }
};
var attempt = (f) => {
  try {
    return f();
  } catch {
    return null;
  }
};
function firstUse(ast, name) {
  let at2 = null;
  (function walk(n) {
    if (n.type === "Identifier" && n.name === name && (!at2 || n.start < at2.start)) at2 = { start: n.start, end: n.end };
    for (const k in n) {
      if (k === "property" && !n.computed || k === "key" && !n.computed && !n.shorthand) continue;
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk(c);
    }
  })(ast);
  return at2;
}
function run(source, opts = {}) {
  const p = new Program(source, opts);
  p.syncLogs = p.logs.slice();
  return p;
}

// src/structure.js
var kids3 = (n) => n.args || n.parts || (n.num ? [n.num] : n.str ? [n.str] : n.src ? [n.src] : []);
var memo = (f) => {
  const m = /* @__PURE__ */ new WeakMap();
  return (x) => {
    if (!m.has(x)) m.set(x, f(x));
    return m.get(x);
  };
};
var within = (a, b) => a.start >= b.start && a.end <= b.end;
var plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
var listsOf = memo((p) => {
  const src = p.source, out = [];
  const wide = ({ start, end }) => {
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
      out.push({ kind: "array", start: n.start, end: n.end, name, record: same2, els: n.elements.map(wide) });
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
    if (l.kind === "num" || !l.value?.includes("\n") || l.value.includes("<") || l.raw.includes("\\\\")) continue;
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
var homes = memo((p) => {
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
function trail(p, root) {
  const order = [], seen = /* @__PURE__ */ new Set(), stack = [[root, 0]], count = /* @__PURE__ */ new Map([[root, 1]]), out = /* @__PURE__ */ new Map();
  if (!(root instanceof N)) return out;
  const lines = new Map(listsOf(p).filter((l) => l.kind === "lines").map((l) => [l.lit, l]));
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top;
    if (!i2 && seen.has(n)) {
      stack.pop();
      continue;
    }
    seen.add(n);
    const ks = kids3(n);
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
    let from = n.t === "sub" ? n.src : null;
    while (from?.t === "cat" && from.parts.length === 1) from = from.parts[0];
    const c = count.get(n), table = from?.t === "lit" && lines.get(from.id);
    if (!c) continue;
    if (table) {
      for (const e of table.els) if (e.vs < n.e && e.ve > n.s) add(e.start, c);
      continue;
    }
    if (n.t === "lit") {
      const l = lines.get(n.id);
      if (l) l.els.forEach((e) => add(e.start, c));
      else add(p.lits[n.id].start, c);
    }
    for (const k of kids3(n)) count.set(k, Math.min((count.get(k) || 0) + c, 1e9));
  }
  return out;
}
var mask = (s) => String(s).replace(/[-+]?\d[\d.,]*/g, "#").replace(/\s+/g, " ").trim();
var rootOf = (p) => p.opts.root;
var pathOf = (el, root) => {
  const path = [];
  for (; el !== root; el = el.parentNode) {
    if (!el?.parentNode) return null;
    path.unshift([...el.parentNode.children].indexOf(el));
  }
  return path;
};
var follow = (path, root) => path.reduce((e, i2) => e?.children[i2], root);
var RULE = /^(br|hr|script|style)$/i;
function look(p, where) {
  const items = [];
  const item = (tag, more) => {
    const x = { tag, uses: /* @__PURE__ */ new Map(), text: /* @__PURE__ */ new Set(), free: "", ...more };
    items.push(x);
    return x;
  };
  const feed = (x, node, plain) => {
    for (const [pos, c] of trail(p, node)) {
      x.uses.set(pos, (x.uses.get(pos) || 0) + c);
      if (!plain) x.text.add(pos);
    }
  };
  if (where.kind === "log") for (const o of p.logged) {
    const x = item("log " + o.site, { key: o.key });
    if (o.node) feed(x, o.node);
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
    const box = follow(where.path, rootOf(p));
    if (!box) return null;
    const byEl = /* @__PURE__ */ new Map(), latest = /* @__PURE__ */ new Map();
    for (const el of box.children) if (!RULE.test(el.localName)) byEl.set(el, item(el.localName, { el }));
    for (const o of p.outputs.values()) {
      if (!o.el) continue;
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
  const home = homes(p), owners = /* @__PURE__ */ new Map(), litAt = new Map(p.lits.map((l) => [l.start, l]));
  for (const x of items) {
    x.by = /* @__PURE__ */ new Map();
    x.shape = /* @__PURE__ */ new Set();
    for (const [pos, c] of x.uses) {
      const h = home(pos);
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
  const own = (l) => {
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
  return { items, lists, own, deco };
}
function levels(p, target) {
  if (target?.nodeType) {
    const root = rootOf(p), out2 = [];
    let e = target.nodeType === 1 ? target : target.parentNode;
    if (!root || !root.contains(e)) return null;
    for (; e !== root; e = e.parentNode) if (!/^(td|th)$/.test(e.localName)) out2.push({ where: { kind: "page", path: pathOf(e.parentNode, root) }, el: e });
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
    const v = look(p, where), i2 = v ? v.items.findIndex(is) : -1;
    if (i2 < 0) continue;
    for (const list2 of v.lists) {
      const own = v.own(list2), k = own[i2];
      if (k === -2 && !out.length) why2 = `This depends on several rows${list2.name ? " of " + list2.name : ""}, so it is not clear which one you mean.`;
      if (k < 0 || list2.record || v.deco(list2)) continue;
      const apart = (l) => !within(l, list2) && !within(list2, l) && !v.deco(l);
      let group = v.items.map((_, j) => j).filter((j) => own[j] === k);
      if (v.lists.some((l) => apart(l) && new Set(group.map((j) => v.own(l)[j]).filter((x) => x >= 0)).size > 1)) {
        if (!out.length) why2 = "This is made from two lists crossed with each other, so removing a row from either would change other items too.";
        continue;
      }
      out.push({ where, i: i2, list: list2, k, group, with: [] });
      const pals = v.lists.filter((l) => l !== list2 && l.kind === list2.kind && l.els.length === list2.els.length && !within(l, list2) && !within(list2, l) && inStep(v, list2, l));
      for (const set of /* @__PURE__ */ new Set([pals.filter((l) => !v.deco(l)), pals])) if (set.length) out.push({ where, i: i2, list: list2, k, with: set, group: v.items.map((_, j) => j).filter((j) => [list2, ...set].some((l) => v.own(l)[j] === k)) });
    }
  }
  return { out, why: why2 };
}
function inStep(v, a, b) {
  const A = v.own(a), B = v.own(b), both = A.map((x, j) => [x, B[j]]).filter(([x, y]) => x >= 0 && y >= 0);
  if (both.length) return both.every(([x, y]) => x === y);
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
  const el = l.els[k], prev = l.els[k - 1], next = l.els[k + 1], close = l.end - 1;
  const own = comma(src, el.end, next ? next.start : close), line = src.lastIndexOf("\n", el.start - 1) + 1;
  let nl = src.indexOf("\n", own < 0 ? el.end : own + 1);
  if (nl < 0) nl = src.length;
  const alone = line > l.start && !src.slice(line, el.start).trim() && nl < close && /^\s*(\/\*((?!\*\/).)*\*\/\s*)*(\/\/.*)?$/.test(src.slice(own < 0 ? el.end : own + 1, nl));
  return { el, prev, next, own, line, nl, alone, close };
}
function cuts(src, l, k) {
  if (l.kind === "lines") return k + 1 < l.els.length ? [[l.els[k].start, l.els[k + 1].start]] : [[l.els[k - 1].end, l.els[k].end]];
  const { el, prev, next, own, line, nl, alone, close } = place2(src, l, k), stop = own < 0 ? el.end : own + 1;
  if (!prev && !next && !(src.slice(l.start + 1, el.start) + src.slice(alone ? nl : stop, close)).trim()) return [[l.start + 1, close]];
  if (alone) {
    const above = (at2) => {
      const s2 = src.lastIndexOf("\n", at2 - 2) + 1;
      return s2 > l.start && s2 < at2 && /^\s*(\/\/.*|\/\*((?!\*\/).)*\*\/\s*)$/.test(src.slice(s2, at2 - 1)) ? s2 : at2;
    };
    let s = line;
    while (above(s) !== s) s = above(s);
    if (s !== line && next) {
      const n = src.lastIndexOf("\n", next.start - 1) + 1;
      if (n <= nl || above(n) === n) s = line;
    }
    const c = !next && own < 0 && prev ? comma(src, prev.end, el.start) : -1;
    return [...c < 0 ? [] : [[c, c + 1]], [s, nl + 1]];
  }
  if (!next && prev) {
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
  const el = l.els[k], copy = src.slice(el.start, el.end);
  if (l.kind === "lines") {
    const sep2 = k + 1 < l.els.length ? src.slice(el.end, l.els[k + 1].start) : src.slice(l.els[k - 1].end, el.start);
    return { put: [[el.end, sep2 + copy]], skip: sep2.length };
  }
  const { own, line, nl, alone } = place2(src, l, k);
  if (alone) {
    const crlf = src[nl - 1] === "\r", lead = (crlf ? "\r\n" : "\n") + src.slice(line, el.start), at2 = crlf ? nl - 1 : nl;
    return { put: own < 0 ? [[el.end, ","], [at2, lead + copy]] : [[at2, lead + copy + ","]], skip: lead.length };
  }
  const gaps = l.els.slice(1).map((e, i2) => src.slice(l.els[i2].end, e.start)).filter((g) => /^,\s*$/.test(g));
  const sep = gaps.length && (gaps.every((g) => g.includes("\n")) || !gaps[0].includes("\n")) ? gaps[0] : ", ";
  return { put: [[el.end, sep + copy]], skip: sep.length };
}
function rewrite(src, c, act) {
  const lists = [c.list, ...c.with], gone = /* @__PURE__ */ new Set(), spans = [];
  let out = src;
  if (act === "remove") {
    for (const l of lists) {
      gone.add(l.els[c.k].start);
      spans.push(...cuts(src, l, c.k));
    }
    spans.sort((a, b) => a[0] - b[0]);
    for (const [s, e] of [...spans].reverse()) out = out.slice(0, s) + out.slice(e);
  } else {
    const all = lists.flatMap((l) => {
      const { put, skip } = inserts(src, l, c.k);
      return put.map(([at2, text], i2) => ({ at: at2, text, skip: i2 === put.length - 1 ? skip : -1 }));
    }).sort((a, b) => a.at - b.at);
    let add = 0;
    for (const { at: at2, text, skip } of all) {
      spans.push([at2 + add, at2 + add + text.length]);
      if (skip >= 0) gone.add(at2 + add + skip);
      add += text.length;
    }
    for (const { at: at2, text } of [...all].reverse()) out = out.slice(0, at2) + text + out.slice(at2);
  }
  return { source: out, gone, toLong: (pos) => {
    for (const [s, e] of spans) if (pos >= s) pos += e - s;
    return pos;
  } };
}
var visible = (p) => rootOf(p) ? rootOf(p).innerHTML : p.logs.join("\n") + [...p.outputs.values()].filter((o) => o.kind === "return").map((o) => o.value).join("\n");
var broken = (p) => visible(p).match(/\b(undefined|NaN)\b|Infinity/g) || [];
function compare(long, i2, group, gone, short, toLong, rows, primary) {
  const ownersOf = (v, map) => v.items.map((_, j) => {
    const m = /* @__PURE__ */ new Map();
    for (const l of v.lists) if (!v.deco(l)) {
      const k = v.own(l)[j];
      if (k >= 0 && !gone.has(map(l.els[k].start))) m.set(map(l.start), map(l.els[k].start));
    }
    return m;
  });
  const id = (x) => x, A = ownersOf(long, id), B = ownersOf(short, toLong);
  const shape = (x, map) => [...x.shape].map(map).sort((a, b) => a - b).join();
  const sa = long.items.map((x) => shape(x, id)), sb = short.items.map((x) => shape(x, toLong));
  const same2 = (a, b) => {
    const x = long.items[a], y = short.items[b];
    if (x.tag !== y.tag || x.free !== y.free) return false;
    if (!A[a].size) return sa[a] === sb[b];
    for (const [l, e] of A[a]) if (B[b].get(l) !== e) return false;
    return true;
  };
  const loose = (a) => group.includes(a) || !A[a].size && !long.items[a].by.has(primary);
  let at2 = /* @__PURE__ */ new Set([0]);
  for (let a = 0; a < long.items.length; a++) {
    const to = /* @__PURE__ */ new Set();
    for (const b of at2) {
      if (a === i2 || loose(a)) to.add(b);
      if (a !== i2 && b < short.items.length && same2(a, b)) to.add(b + 1);
    }
    at2 = to;
  }
  const count = (v, f) => {
    const m = /* @__PURE__ */ new Map();
    v.items.forEach((x, j) => f(j) && m.set(x.tag, (m.get(x.tag) || 0) + 1));
    return m;
  };
  const all = count(long, () => true), left = count(short, () => true), mine = count(long, (j) => group.includes(j)), idle = count(long, (j) => !group.includes(j) && loose(j));
  const extra = rows === 1 && [...at2].some((b) => B.slice(b).every((m, j) => !m.size && !(short.items[b + j].tag === long.items[i2].tag && sb[b + j] === sa[i2])));
  if (!at2.has(short.items.length) && !extra) return false;
  for (const [tag, n] of all) if (n - (left.get(tag) || 0) > (mine.get(tag) || 0) + Math.ceil((idle.get(tag) || 0) / rows)) return false;
  return true;
}
function offstage(p, source) {
  const o = p.opts, quiet = { ...o, console: void 0 };
  if (!o.root || !o.plainGlobals) return run(source, quiet);
  const { __html, ...globals } = o.plainGlobals(), body = globals.document.body;
  return run(source, { ...quiet, globals: { ...o.globals, ...globals }, reset: void 0, html: void 0, root: o.root === o.root.ownerDocument.body ? body : body.firstElementChild });
}
var verb = { remove: "Removing", duplicate: "Duplicating" };
var snap = (p, c) => ({ view: look(p, c.where), bad: broken(p) });
function judge(was, q, c, act, w) {
  if (q.error) return `${verb[act]} this row stops the program with an error: ${q.error.message}`;
  const bad = broken(q), had = was.bad;
  if (bad.length > had.length) return `${verb[act]} this row makes the output show "${bad.find((x) => !had.includes(x)) || bad[0]}".`;
  const before = was.view, after = look(q, c.where);
  if (!after) return `${verb[act]} this row changes the layout of the page around it, so the result cannot be checked.`;
  const rows = c.list.els.length;
  if (act === "remove") {
    if (compare(before, c.i, c.group, w.gone, after, w.toLong, rows, c.list)) return null;
    const like = (v, map) => v.items.filter((x) => x.tag === before.items[c.i].tag && [...x.shape].map(map).sort().join() === [...before.items[c.i].shape].sort().join()).length;
    return like(after, w.toLong) >= like(before, (x) => x) ? "Without that row this would still be there: something else takes its place." : "Removing that row would change other items too, not just this one." + (before.lists.length > 1 ? " They are made from more than one list." : "");
  }
  const twin = (l) => l.els.findIndex((e) => w.gone.has(e.start)), lists = after.lists.filter((l) => twin(l) >= 0);
  const group = after.items.map((_, j) => j).filter((j) => lists.some((l) => after.own(l)[j] === twin(l)));
  const chosen = before.items[c.i], shape = [...chosen.shape].map(w.toLong).sort().join();
  const from = c.list.els[c.k].start, main = lists.find((l) => l.start === w.toLong(c.list.start));
  const rel = (x, l, s) => (x.by.get(l) || []).map(([pos]) => pos - s).sort().join();
  const i2 = main ? group.find((j) => {
    const x = after.items[j];
    return x.tag === chosen.tag && [...x.shape].sort().join() === shape && rel({ by: /* @__PURE__ */ new Map([[main, (x.by.get(main) || []).filter((e) => e[1] === twin(main))]]) }, main, main.els[twin(main)].start) === rel({ by: /* @__PURE__ */ new Map([[c.list, chosen.by.get(c.list).filter((e) => e[1] === c.k)]]) }, c.list, from);
  }) : void 0;
  if (i2 === void 0) return "The copy would not show up in the output.";
  c.made = after.items[i2];
  return compare(after, i2, group, w.gone, before, w.toLong, rows + 1, main) ? null : "Duplicating that row would change other items too, not just add one.";
}
function attempt2(p, c, act) {
  const lits = p.lits.filter((l) => [c.list, ...c.with].some((x) => within(l, x.els[c.k])));
  if (act === "remove" && lits.some((l) => p.opts.locked?.(l))) return { why: "Something in this row is locked." };
  const w = rewrite(p.source, c, act);
  let q;
  try {
    q = offstage(p, w.source);
  } catch (e) {
    return { why: `${verb[act]} this row stops the program with an error: ${e.message}` };
  }
  const why2 = judge(snap(p, c), q, c, act, w);
  q.dispose();
  return why2 ? { why: why2 } : { w };
}
function around(p, c) {
  const row = c.list.els[c.k], here = look(p, c.where), own = here.own(c.list), uses = (x) => [...x.keys()].some((pos) => pos >= row.start && pos < row.end);
  const spots = new Set(outside(p, c.where).filter((o) => uses(trail(p, o.node))).map((o) => o.el || o.key));
  const totals = here.items.filter((x, j) => !c.group.includes(j) && own[j] === -2 && uses(x.uses));
  return spots.size + totals.length;
}
function outside(p, where) {
  const box = where.kind === "page" && follow(where.path, rootOf(p));
  return [...p.outputs.values()].filter((o) => o.node && (o.el ? o.el.isConnected && !(box && box !== o.el && box.contains(o.el)) : where.kind !== o.kind));
}
function shown(p, where, start, gone, map = (x) => x) {
  return outside(p, where).filter((o) => o.kind === "text" || o.kind === "log").map((o) => {
    const s = new Set([...trail(p, o.node).keys()].flatMap((pos) => homes(p)(pos).filter(([l]) => map(l.start) === start).map(([l, k]) => map(l.els[k].start))));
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
    const r = attempt2(this, c, a);
    if (r.w) return { ok: true, program: this, target, row: c, ...tell(this, c), els: c.group.map((j) => look(this, c.where).items[j].el).filter(Boolean) };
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
  const c = it.row, r = attempt2(p, c, act);
  if (r.why) return refuse(p, r.why);
  const { w } = r, info = [c.list, ...c.with].map((list2) => tell(p, { ...c, list: list2 }));
  const was = snap(p, c), long = act === "remove" ? (x) => x : w.toLong, start = long(c.list.start), also = around(p, c), had = shown(p, c.where, start, w.gone, long);
  const q = p.rerun(w.source), bad = judge(was, q, c, act, w) || ((m) => m && `Refused: tracing this program changes how it behaves (${m}).`)(q.mismatch());
  if (bad) {
    q.dispose();
    return refuse(p, bad, p.rerun(p.source));
  }
  const moved = had !== shown(q, c.where, start, w.gone, act === "remove" ? w.toLong : (x) => x);
  const note = [also && act === "remove" ? `It was also used in ${plural(also, "other place")}, which changed or went too.` : "", moved ? "Something else in the output now shows a different row." : ""].filter(Boolean).join(" ");
  const at2 = new Map(q.lits.map((l) => [act === "remove" ? w.toLong(l.start) : l.start, l.id])), ids = p.lits.map((l) => at2.get(act === "remove" ? l.start : w.toLong(l.start)) ?? -1);
  const rows = act === "remove" ? info : listsOf(q).flatMap((l) => l.els.flatMap((e, k) => w.gone.has(e.start) ? [tell(q, { list: l, k })] : []));
  return { ok: true, source: q.source, program: q, structure: { act, rows, note, ids }, also, at: act === "duplicate" && c.made?.el ? pathOf(c.made.el, rootOf(q)) : void 0 };
}
Program.prototype.remove = function(target) {
  return change(this, target, "remove");
};
Program.prototype.duplicate = function(target) {
  return change(this, target, "duplicate");
};

// src/select.js
function selection({ win, doc, root, opts, finish, typing, program }) {
  let now = null, press = null, boxes = [];
  const color = opts.color || "#e8590c";
  const path = (el) => {
    const p = [];
    for (; el && el !== root; el = el.parentNode) p.unshift([...el.parentNode?.children || []].indexOf(el));
    return el ? p : null;
  };
  const follow2 = (p) => p.reduce((e, i2) => e?.children[i2], root);
  const middle = (r) => [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
  function draw() {
    let rects = now ? now.els.filter((e) => e.isConnected).map((e) => e.getBoundingClientRect()) : [];
    if (rects.length > 1) {
      const all = { left: Math.min(...rects.map((r) => r.left)), top: Math.min(...rects.map((r) => r.top)), right: Math.max(...rects.map((r) => r.right)), bottom: Math.max(...rects.map((r) => r.bottom)) };
      const near = [...now.els[0].parentNode.children].filter((e) => !now.els.includes(e) && now.els.some((m) => m.localName === e.localName));
      if (!near.some((e) => {
        const [x, y] = middle(e.getBoundingClientRect());
        return x > all.left && x < all.right && y > all.top && y < all.bottom;
      })) rects = [all];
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
      b.style.cssText = `position:fixed;pointer-events:none;z-index:2147483645;box-sizing:border-box;border-radius:6px;border:2.5px ${now.item ? "solid" : "dashed"} ${color};background:color-mix(in srgb, ${color} 9%, transparent);opacity:${now.quiet ? 0.45 : 1};left:${r.left - m}px;top:${r.top - m}px;width:${r.right - r.left + 2 * m}px;height:${r.bottom - r.top + 2 * m}px`;
    });
  }
  function tell2() {
    const i2 = now?.item;
    opts.onSelect?.(now && { ok: !!i2, typing: !!now.quiet, label: i2?.label, line: i2?.line, start: i2?.start, end: i2?.end, text: i2?.text, reason: now.reason });
  }
  function set(next2) {
    if (!next2 && !now) return;
    now = next2;
    draw();
    tell2();
  }
  const clear = () => set(null);
  function select(el, quiet) {
    if (!el || !root.contains(el) || el === root) {
      clear();
      return null;
    }
    const p = program(), item = p.item(el);
    if (item.ok) set({ el, path: path(el), els: item.els, item, quiet });
    else if (!quiet && [...p.outputs.values()].some((o) => o.el === el && o.kind !== "text")) set({ el, path: path(el), els: [el], item: null, reason: item.reason });
    else clear();
    return now && now.item;
  }
  function refresh() {
    if (!now || now.el.isConnected) return;
    const el = follow2(now.path), q = now.quiet;
    now = null;
    if (el) select(el, q);
    if (!now) {
      draw();
      tell2();
    }
  }
  function act(kind) {
    if (!now) return null;
    const from = program().source, r = now.item ? program()[kind](now.item) : { ok: false, reason: now.reason };
    if (r.ok) set(null);
    finish(r, { from, structure: r.structure, also: r.also || 0, changes: [] });
    if (r.ok && kind === "duplicate" && r.at) select(follow2(r.at));
    return r;
  }
  function next(step = 1) {
    refresh();
    const all = [...root.querySelectorAll("*")], mine = now ? now.els : [];
    const inMine = (e) => mine.some((m) => m === e || m.contains(e) || e.contains(m));
    let i2 = now ? step > 0 ? Math.max(...mine.map((m) => all.indexOf(m))) : Math.min(...mine.map((m) => all.indexOf(m))) : step > 0 ? -1 : all.length;
    for (let n = 0; n < 400; n++) {
      i2 += step;
      if (i2 < 0 || i2 >= all.length) break;
      if (inMine(all[i2])) continue;
      const item = program().item(all[i2]);
      if (item.ok && !item.els.some((e) => mine.includes(e))) {
        set({ el: all[i2], path: path(all[i2]), els: item.els, item });
        item.els[0]?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        draw();
        return item;
      }
    }
    if (!now) opts.onSelect?.({ ok: false, reason: "There are no rows from a list on this page." });
    return now && now.item;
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
      if (now) win.focus();
    }
  }
  const field = (el) => el && (/^(input|textarea|select)$/i.test(el.localName) || el.isContentEditable);
  function key(e) {
    if (typing()) {
      if (now && e.target === typing()) {
        if (e.key === "Enter") clear();
        if (e.key === "Escape") set({ ...now, quiet: false });
      }
      return;
    }
    if (!now || now.quiet || field(e.target)) return;
    const mod = e.ctrlKey || e.metaKey, plain = !mod && !e.altKey;
    const go = plain && e.key === "Escape" ? clear : plain && (e.key === "Delete" || e.key === "Backspace") ? () => act("remove") : mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "d" ? () => act("duplicate") : plain && /^Arrow(Right|Down)$/.test(e.key) ? () => next(1) : plain && /^Arrow(Left|Up)$/.test(e.key) ? () => next(-1) : null;
    if (!go) return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.repeat || /^Arrow/.test(e.key)) go();
  }
  const on = [[doc, "pointerdown", down], [doc, "pointerup", up], [doc, "pointercancel", up], [doc, "keydown", key], [doc, "scroll", draw], [win, "resize", draw]];
  for (const [t, k, f] of on) t.addEventListener(k, f, true);
  return { select, next, clear, refresh, remove: () => act("remove"), duplicate: () => act("duplicate"), destroy() {
    clear();
    for (const [t, k, f] of on) t.removeEventListener(k, f, true);
  } };
}

// src/live.js
var SVG = "http://www.w3.org/2000/svg";
var MEASURES = /getBoundingClientRect|getComputedStyle|(client|offset|scroll)(Width|Height|Left|Top)|innerWidth|innerHeight|getBBox|localStorage|measureText/;
var GEOMETRY = /^([xy][12]?|c[xy]|r[xy]?|width|height|left|top|right|bottom|transform)$/;
var OUTSIDE = /localStorage|sessionStorage|indexedDB|\.cookie|\b(window|self|globalThis|parent|top|frames|defaultView)\s*(\?\.|\.|\[)\s*['"`]?document/;
function numberIn(n) {
  if (!(n instanceof N)) return null;
  if (typeof n.v === "number") return { num: n, unit: "" };
  const parts = flat(n), nums = parts.filter((p) => p.t === "fmt");
  const rest = parts.filter((p) => p.t !== "fmt").map((p) => p.v).join("").trim();
  if (nums.length === 1 && !/\d/.test(rest)) return { num: nums[0].num, unit: rest };
  if (!nums.length && /^-?[\d.]+[a-z%]*$/i.test(n.v.trim())) return { num: parseNode(n, parseFloat), unit: n.v.trim().replace(/^[-\d.]+/, "") };
  return null;
}
function translateIn(n) {
  if (!(n instanceof N) || !/^\s*translate(3d)?\(/.test(n.v) || /\).*\(/.test(n.v)) return null;
  const nums = flat(n).filter((p) => p.t === "fmt").map((p) => p.num);
  return nums.length === 2 ? nums : null;
}
function live(source, opts = {}) {
  const win = opts.window || window, doc = win.document, root = opts.root || doc.body;
  const first = root.innerHTML, headCount = doc.head.childNodes.length, bodyAttrs = [...doc.body.attributes].map((a) => [a.name, a.value]);
  let lastHover = null, program = null, drag = null, offer = null, box, input = null, dead = false;
  const ids = (d) => Object.fromEntries([...d.querySelectorAll("[id]")].filter((e) => /^[a-zA-Z_$][\w$]*$/.test(e.id)).map((e) => [e.id, e]));
  const runOpts = {
    window: win,
    root,
    choose: opts.choose,
    locked: opts.locked,
    maxLoops: opts.maxLoops,
    console: opts.console,
    reset() {
      root.innerHTML = first;
      while (doc.head.childNodes.length > headCount) doc.head.lastChild.remove();
      for (const a of [...doc.body.attributes]) doc.body.removeAttribute(a.name);
      for (const [k, v] of bodyAttrs) doc.body.setAttribute(k, v);
    },
    html: () => root.innerHTML,
    skipCheck: (s) => MEASURES.test(s),
    noExplain: (s) => OUTSIDE.test(s),
    plainGlobals() {
      const d = doc.implementation.createHTMLDocument("");
      let r = d.body;
      if (root !== doc.body) {
        r = d.createElement(root.tagName);
        for (const a of root.attributes) r.setAttribute(a.name, a.value);
        d.body.append(r);
      }
      r.innerHTML = first;
      return { document: d, ...ids(d), __html: () => r.innerHTML };
    }
  };
  const start = (src) => {
    program?.dispose();
    program = (opts.run || run)(src, runOpts);
    offer = null;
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
  const inside = (r, x, y, m = 2) => x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;
  const blind = () => [...program.blind.values()].filter((o) => o.el?.isConnected);
  function textAt(el, x, y, from = outs()) {
    const c = from.filter((o) => o.kind === "text" && (o.el === el || o.el.parentNode === el));
    return c.find((o) => inside(rectOf(o), x, y)) || (c.length === 1 && inside({ ...edges(rectOf(c[0])), left: -1e9, right: 1e9 }, x, y) && !outs().some((o) => o.el === el && o.kind !== "text") ? c[0] : null);
  }
  const tip = (el, i2) => {
    const m = el.getScreenCTM?.(), x = el["x" + i2]?.baseVal.value, y = el["y" + i2]?.baseVal.value;
    return m && x !== void 0 ? { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f } : null;
  };
  const middle = (r) => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });
  function handles(el, x, y, from = outs()) {
    const mine = from.filter((o) => o.el === el && (o.kind === "attr" || o.kind === "style"));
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
    const local = (dx, dy) => ({ x: dx, y: dy });
    const still = () => {
      for (const a of el.getAnimations?.() || []) try {
        a.finish();
      } catch {
      }
      return el.getBoundingClientRect();
    };
    const slopes = (o, n) => {
      const st = el.style, v = n.num.v, step = n.unit && n.unit !== "px" ? Math.abs(v) * 0.1 || 1 : 8, css = el.getAttribute("style"), attr = el.getAttribute(o.name);
      let moved = null;
      for (const d of [step, -step]) {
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
    for (const [name, axis, size] of [["height", "y", true], ["width", "x", true], ["left", "x"], ["top", "y"], ["right", "x"], ["bottom", "y"]]) {
      const o = get(name, "style") || size && get(name, "attr");
      if (!o) continue;
      const n = numberIn(o.node);
      if (!n || typeof n.num.v !== "number") continue;
      const m = slopes(o, n), at2 = axis === "x" ? x : y, pair = axis === "x" ? ["left", "right"] : ["top", "bottom"];
      const top = Math.max(...pair.map((e) => Math.abs(m[e])));
      const edge = pair.sort((a, b) => Math.abs(at2 - r[a]) - Math.abs(at2 - r[b])).find((e) => Math.abs(m[e]) > top * 0.3);
      if (!edge || top < 1e-4) continue;
      found.push({ axis, size, edge, near: pair[0], sign: 1 / m[edge], tol: 0.5 / Math.abs(m[edge]), key: o.key, build: (p) => numberIn(latest(p, o.key))?.num, toLocal: local });
    }
    const t = get("transform", "style");
    if (t && translateIn(t.node)) for (const [i2, axis] of ["x", "y"].entries()) found.push({ axis, edge: axis === "x" ? "left" : "top", sign: 1, tol: 0.5, key: t.key, build: (p) => translateIn(latest(p, t.key))?.[i2], toLocal: local });
    const near = (h) => Math.abs((h.axis === "x" ? x : y) - r[h.edge]) <= 7;
    const resize = found.filter((h) => h.size && near(h) && found.some((o) => o.axis === h.axis && !o.size));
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
        if (!c || c.score >= 6.5 || (c.role === "formula" || c.role === "seed") && unwritten(n)) continue;
        const reach = h.edge && r[h.edge] !== void 0 || h.at !== void 0 ? 0.8 * Math.abs((h.axis === "x" ? x : y) - (h.at ?? r[h.edge])) / Math.max(h.axis === "x" ? r.width : r.height, 1) : 0, cost = c.score - rough(c) + reach;
        if (!best[h.axis] || cost < best[h.axis].cost - 1e-9) best[h.axis] = { ...h, cost, node: n, v0: n.v, leaf: c.leaf, lit: c.lit, score: c.score, clear: !h.far && c.role !== "formula" && c.role !== "seed" };
      }
    }
    return best;
  }
  function stuckAt(el, x, y) {
    const all = [...outs(), ...blind()];
    for (let e = el, i2 = 0; e && e.nodeType === 1 && e !== root && i2 < 6; e = e.parentNode, i2++) {
      const hs = all.some((o) => o.el === e && o.kind !== "text") ? handles(e, x, y, all) : [];
      if (hs.length) return hs;
    }
    return null;
  }
  function explain(because) {
    if (because) opts.onEdit?.({ ok: false, ...because, source: program.source, changes: [], choices: [], also: 0, commit: true });
  }
  function shapeAt(el, x, y) {
    for (let e = el, i2 = 0; e && e.nodeType === 1 && e !== root && i2 < 6; e = e.parentNode, i2++) {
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
  const brief = (c, src = program.source) => ({ label: c.label, before: c.before, after: c.text ?? c.after, from: c.from, to: c.to, line: src.slice(0, c.start).split("\n").length });
  function finish(r, info) {
    if (r.program) program = r.program;
    hide();
    lastHover = null;
    picker?.refresh();
    opts.onEdit?.({ ok: r.ok, unchanged: !!r.unchanged, ask: !!r.ask, reason: r.reason, where: r.where, kind: r.kind, source: program.source, changes: r.change ? [r.change] : [], choices: (r.choices || []).map((c) => brief(c)), chosen: r.chosen, close: r.close, also: (r.also || []).length, moved: !!r.moved, commit: true, ...info });
    return r;
  }
  function edit(key, value, o) {
    hide();
    offer = null;
    const from = program.source;
    if (!program.find(key)) {
      const el = o?.el, now = el && outs().find((q) => q.el === el && q.kind === "text");
      if (!now) return finish({ ok: false, kind: "moving", reason: "This keeps changing on its own, so there is no settled value to edit.", source: from, program }, { key, value, from });
      key = now.key;
    }
    return finish(program.edit(key, value, o), { key, value, from });
  }
  function openText(o) {
    const r = rectOf(o), host = o.el.nodeType === 1 ? o.el : o.el.parentNode, cs = win.getComputedStyle(host), text = String(u(o.node));
    const lead = text.match(/^\s*/)[0], tail = text.trim() ? text.match(/\s*$/)[0] : "", shown2 = text.trim();
    input = doc.createElement("input");
    input.setAttribute("data-backwrite", "");
    input.setAttribute("aria-label", "Edit this output");
    input.value = shown2;
    const size = parseFloat(cs.fontSize) * (host.namespaceURI === SVG ? host.getScreenCTM?.()?.d || 1 : 1), left = r.left - 7;
    input.style.cssText = `position:fixed;z-index:2147483647;box-sizing:border-box;left:${left}px;top:${r.top - 4}px;height:${r.height + 8}px;width:${Math.min(Math.max(r.width + 40, 70), Math.max(win.innerWidth - left - 4, 70))}px;font:${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily};letter-spacing:${cs.letterSpacing};color:#111;background:#fff;border:2px solid ${opts.color || "#e8590c"};border-radius:5px;padding:0 5px;outline:none;margin:0`;
    doc.documentElement.append(input);
    input.focus();
    const m = shown2.match(/-?\d[\d,. ]*\d|\d/);
    if (m) input.setSelectionRange(m.index, m.index + m[0].length);
    else input.select();
    let done = false;
    const close = (save) => {
      if (done) return;
      done = true;
      const v = input.value;
      input.remove();
      input = null;
      if (save && v !== shown2) edit(o.key, lead + v + tail, { el: o.el });
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") close(true);
      if (e.key === "Escape") close(false);
    });
    input.addEventListener("blur", () => close(true));
    hide();
  }
  const ours = (e) => e.target.closest?.("[data-backwrite]");
  function down(e) {
    if (e.button || dead || ours(e)) return;
    if (input) input.blur();
    const text = textAt(e.target, e.clientX, e.clientY), shape = shapeAt(e.target, e.clientX, e.clientY);
    if (!text && !shape) {
      const flat2 = textAt(e.target, e.clientX, e.clientY, blind()), hs = stuckAt(e.target, e.clientX, e.clientY);
      if (flat2 || hs) drag = { x: e.clientX, y: e.clientY, flat: flat2, hs };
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
    if (!drag || drag.flat || drag.hs) return hover(e);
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
    if (!drag.frame) drag.frame = win.requestAnimationFrame(() => {
      if (drag) {
        drag.frame = 0;
        pull(...drag.next);
      }
    });
  }
  const spot = (r, edge) => edge === "midX" ? (r.left + r.right) / 2 : edge === "midY" ? (r.top + r.bottom) / 2 : r[edge];
  function lag(h, dx, dy) {
    const el = program.outputs.get(h.key)?.el;
    if (h.end && h.at !== void 0 && el?.isConnected) {
      const now = tip(el, h.end);
      return now ? h.at + (h.axis === "x" ? dx : dy) - now[h.axis] : 0;
    }
    if (!h.edge || !el?.isConnected) return 0;
    for (const a of el.getAnimations?.() || []) try {
      a.finish();
    } catch {
    }
    return spot(drag.shape.r, h.edge) + (h.axis === "x" ? dx : dy) - spot(el.getBoundingClientRect(), h.edge);
  }
  function swung(h, d) {
    const el = program.outputs.get(h.key)?.el;
    if (!el?.isConnected || drag.on.length > 1) return false;
    const was = middle(drag.shape.r), now = middle(el.getBoundingClientRect()), k = h.axis === "x" ? "y" : "x";
    return Math.abs(now[k] - was[k]) > Math.max(20, 1.5 * Math.abs(d));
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
    p = settle(p, goals);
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
      const went = spot(el.getBoundingClientRect(), h.near) - spot(drag.shape.r, h.near);
      if (Math.abs(went) > 2 && Math.abs(target - h.v0) > 1e-9) {
        h.edge = h.near;
        h.tol = 0.5 * Math.abs((target - h.v0) / went);
        h.sign = (target - h.v0) / h.toLocal(h.axis === "x" ? went : 0, h.axis === "y" ? went : 0)[h.axis];
        return pull(dx, dy);
      }
    }
    const off = on2.map((h) => h.size && goals.find((g) => g.h === h).target === 0 ? 0 : lag(h, dx, dy)), swing = on2.some((h) => swung(h, h.axis === "x" ? dx : dy)), far = swing || off.some((d) => Math.abs(d) > 2);
    drag.off = far;
    const left = Math.max(...off.map(Math.abs)), better = !tries || left < drag.left - 0.5;
    drag.left = left;
    if (far && !swing && better && tries < 5) {
      on2.forEach((h, i2) => {
        const want = h.axis === "x" ? dx : dy, asked = want + h.more, went = want - off[i2], gain = asked / went;
        h.more = Math.abs(went) > 1 && gain > 0.05 && gain < 50 ? want * gain - want : h.more + off[i2];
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
  function settle(p, goals) {
    for (let i2 = 0; i2 < 4 && !p.error; i2++) {
      const off = goals.find((g) => g.leaf.t === "lit" && missed(p, g));
      if (!off) break;
      const n = off.h.build(p), leaf = n instanceof N && leaves(n).find((l) => l.t === "lit" && l.id === off.leaf.id);
      const x = leaf && solveLeaf(n, leaf, off.target, (v) => Math.abs(v - off.target) <= off.h.tol);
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
  function report(commit, extra) {
    tell2(drag.on.map((h) => h.lit), { commit, from: drag.from, stuck: !!drag.stuck, ...extra });
  }
  function tell2(lits, info) {
    const changes = [...new Map(lits.map((l) => [l.id, l])).values()].map((l) => {
      const now = program.lits[l.id];
      return { id: l.id, label: l.label, start: now.start, end: now.end, before: l.raw, after: now.raw };
    }).filter((c) => c.before !== c.after);
    opts.onEdit?.({ ok: true, source: program.source, changes, choices: [], also: 0, drag: true, ...info });
  }
  function rivals({ h, leaf, target }, { base, shape }, max) {
    const all = base.solve([{ num: h.node, target, accept: (x) => Math.abs(x - target) <= h.tol }], h.node).list;
    const used = all.find((c) => c.leaf === leaf || leaf.t === "lit" && c.leaf.t === "lit" && c.leaf.id === leaf.id);
    if (!used) return [];
    const parts = [...base.outputs.values()].filter((o) => o.el === shape.el && o.node && GEOMETRY.test(o.name)).flatMap((o) => translateIn(o.node) || numberIn(o.node)?.num || []);
    const cost = (c) => c.score - spread(c), small = (c) => (!c.label || c.label.endsWith("]")) && c.role !== "formula" && Number.isInteger(c.from) && Math.abs(c.from) < 10;
    const bare = (c) => c.role === "formula";
    const good = all.filter((c) => c !== used && cost(c) < (bare(c) ? 6 : 5) && !(small(c) && !Number.isInteger(c.to)) && parts.every((n) => Math.abs(replay(n, c.leaf, c.to) - replay(n, used.leaf, used.to)) <= h.tol * 3));
    const best = [...good.filter((c) => !bare(c)), ...good.filter((c) => bare(c) && cost(c) < 5)];
    return [used, ...(best.length ? best : good).slice(0, max)];
  }
  function present(asking) {
    const two = offer.sides.filter((s) => s.c).length > 1, open = asking ? [offer.ask[0]] : offer.sides;
    offer.shown = open.flatMap((side) => side.list.filter((c) => asking || c !== side.c).map((c) => ({ side, c })));
    const choices = offer.shown.map(({ side, c }) => ({ ...brief(c, offer.base.source), ...two && { axis: side.h.axis } }));
    if (asking) opts.onEdit?.({ ok: false, ask: true, reason: "More than one change would work. Pick one.", source: program.source, changes: [], choices, also: 0, commit: false, drag: true, from: offer.base.source });
    else tell2(offer.sides.map((s) => (s.c || s.h).lit), { commit: true, from: offer.base.source, choices, chosen: -1, stuck: offer.stuck, ...offer.stuck && offer.why });
  }
  function dropped(why2) {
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
      p = settle(program.rerun(aim(offer.base, goals)), goals);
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
    if (drag.flat || drag.hs) {
      const { flat: flat2, hs } = drag, dx = e.clientX - drag.x, dy = e.clientY - drag.y, far = Math.hypot(dx, dy);
      drag = null;
      if (e.type !== "pointerup") return;
      if (flat2 && far < 4) return explain(program.why(flat2.key));
      return hs && far >= 6 && explain(whyStill(hs, dx, dy));
    }
    if (drag.frame) {
      win.cancelAnimationFrame(drag.frame);
      if (e.type === "pointerup") pull(...drag.next);
    }
    const why2 = drag.moved && drag.stuck && stuckWhy(drag), short = drag.moved && drag.stuck && !drag.off && why2?.kind !== "limit" && drag.on.some((h) => Math.abs(lag(h, ...drag.next)) > 4);
    if (drag.moved && (drag.off || short)) {
      program = program.rerun(drag.from);
      opts.onEdit?.({ ok: false, kind: "layout", reason: "The page would not let this shape follow the pointer, so nothing was changed.", ...short && why2, source: program.source, changes: [], choices: [], also: 0, commit: true });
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
      if (!drag.shape.g[side ? "x" : "y"]) explain(whyStill(stuckAt(drag.shape.el, drag.x, drag.y) || [], dx, dy) || { kind: "none", reason: side ? "No number in this code moves it sideways. Try pulling it up or down." : "No number in this code moves it up or down. Try pulling it sideways." });
    }
    const text = !drag.on && e.type === "pointerup" && drag.text;
    drag = null;
    if (text && text.el.isConnected) openText(text);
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
    const lits = t ? [...allLits(t.node)].map((i2) => program.lits[i2]).filter((l) => l.kind === "num" || l.kind === "str") : [s.g.x, s.g.y].filter((g) => g && g.clear).map((g) => g.lit);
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
    if (outs().some((o) => o.kind === "text" && o.el.parentNode === e.target) && e.target.closest?.("a")) e.preventDefault();
  };
  const on = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up], ["click", cancelClick]];
  start(source);
  for (const [k, f] of on) doc.addEventListener(k, f, { passive: false, capture: true });
  doc.documentElement.addEventListener("pointerleave", leave);
  const picker = selection({ win, doc, root, opts, finish, typing: () => input, program: () => program });
  return {
    get program() {
      return program;
    },
    get source() {
      return program.source;
    },
    set(src) {
      picker.clear();
      start(src);
      return program;
    },
    edit,
    pick,
    select: picker.select,
    selectNext: picker.next,
    remove: () => {
      offer = null;
      return picker.remove();
    },
    duplicate: () => {
      offer = null;
      return picker.duplicate();
    },
    destroy() {
      dead = true;
      picker.destroy();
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
