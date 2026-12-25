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
function isInAstralSet(code2, set2) {
  var pos = 65536;
  for (var i2 = 0; i2 < set2.length; i2 += 2) {
    pos += set2[i2];
    if (pos > code2) {
      return false;
    }
    pos += set2[i2 + 1];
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
    var next3 = code2.charCodeAt(i2);
    if (isNewLine(next3)) {
      return i2 < end - 1 && next3 === 13 && code2.charCodeAt(i2 + 1) === 10 ? i2 + 2 : i2 + 1;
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
function wordsRegexp(words4) {
  return regexpCache[words4] || (regexpCache[words4] = new RegExp("^(?:" + words4.replace(/ /g, "|") + ")$"));
}
function codePointToString(code2) {
  if (code2 <= 65535) {
    return String.fromCharCode(code2);
  }
  code2 -= 65536;
  return String.fromCharCode((code2 >> 10) + 55296, (code2 & 1023) + 56320);
}
var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
var Position = function Position2(line2, col) {
  this.line = line2;
  this.column = col;
};
Position.prototype.offset = function offset(n) {
  return new Position(this.line, this.column + n);
};
var SourceLocation = function SourceLocation2(p, start2, end) {
  this.start = start2;
  this.end = end;
  if (p.sourceFile !== null) {
    this.source = p.sourceFile;
  }
};
function getLineInfo(input, offset2) {
  for (var line2 = 1, cur = 0; ; ) {
    var nextBreak = nextLineBreak(input, cur, offset2);
    if (nextBreak < 0) {
      return new Position(line2, offset2 - cur);
    }
    ++line2;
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
    var tokens2 = options.onToken;
    options.onToken = function(token) {
      return tokens2.push(token);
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
  return function(block, text, start2, end, startLoc, endLoc) {
    var comment = {
      type: block ? "Block" : "Line",
      value: text,
      start: start2,
      end
    };
    if (options.locations) {
      comment.loc = new SourceLocation(this, startLoc, endLoc);
    }
    if (options.ranges) {
      comment.range = [start2, end];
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
  var cls2 = this;
  for (var i2 = 0; i2 < plugins.length; i2++) {
    cls2 = plugins[i2](cls2);
  }
  return cls2;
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
pp$9.strictDirective = function(start2) {
  if (this.options.ecmaVersion < 5) {
    return false;
  }
  var skip = whitespaceRE(this.inModule);
  for (; ; ) {
    skip.lastIndex = start2;
    start2 += skip.exec(this.input)[0].length;
    var match = literal.exec(this.input.slice(start2));
    if (!match) {
      return false;
    }
    if ((match[1] || match[2]) === "use strict") {
      skip.lastIndex = start2 + match[0].length;
      var spaceAfter = skip.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
      var next3 = this.input.charAt(end);
      return end === this.input.length || next3 === ";" || next3 === "}" || lineBreak.test(spaceAfter[0]) && // After a line break, ++/-- start a new statement (ASI), while a
      // single + or - can continue the expression. Same for `in` /
      // `instanceof` vs an identifier that only looks like those keywords.
      !(/[(`.[/*%<>=,?^&]/.test(next3) || (next3 === "+" || next3 === "-") && this.input.charAt(end + 1) !== next3 || next3 === "!" && this.input.charAt(end + 1) === "=" || next3 === "i" && keywordOpAt(this, end));
    }
    start2 += match[0].length;
    skip.lastIndex = start2;
    start2 += skip.exec(this.input)[0].length;
    if (this.input[start2] === ";") {
      start2++;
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
    for (var i2 = 0, list3 = Object.keys(this.undefinedExports); i2 < list3.length; i2 += 1) {
      var name = list3[i2];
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
  var next3 = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next3);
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
    var start2 = next3;
    do {
      next3 += nextCh <= 65535 ? 1 : 2;
    } while (isIdentifierChar(nextCh = this.fullCharCodeAt(next3)));
    if (nextCh === 92) {
      return true;
    }
    var ident = this.input.slice(start2, next3);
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
  var next3 = this.pos + skip[0].length, after;
  return !lineBreak.test(this.input.slice(this.pos, next3)) && this.input.slice(next3, next3 + 8) === "function" && (next3 + 8 === this.input.length || !(isIdentifierChar(after = this.fullCharCodeAt(next3 + 8)) || after === 92));
};
pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
  if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using")) {
    return false;
  }
  var skipRE = whitespaceRE(this.inModule);
  skipRE.lastIndex = this.pos;
  var skip = skipRE.exec(this.input);
  var next3 = this.pos + skip[0].length;
  if (lineBreak.test(this.input.slice(this.pos, next3))) {
    return false;
  }
  if (isAwaitUsing) {
    var usingEndPos = next3 + 5, after;
    if (this.input.slice(next3, usingEndPos) !== "using" || usingEndPos === this.input.length || isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) || after === 92) {
      return false;
    }
    skipRE.lastIndex = usingEndPos;
    var skipAfterUsing = skipRE.exec(this.input);
    next3 = usingEndPos + skipAfterUsing[0].length;
    if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next3))) {
      return false;
    }
  }
  var ch = this.fullCharCodeAt(next3);
  if (!isIdentifierStart(ch) && ch !== 92) {
    return false;
  }
  var idStart = next3;
  do {
    next3 += ch <= 65535 ? 1 : 2;
  } while (isIdentifierChar(ch = this.fullCharCodeAt(next3)));
  if (ch === 92) {
    return true;
  }
  var id3 = this.input.slice(idStart, next3);
  if (keywordRelationalOperator.test(id3)) {
    return false;
  }
  if (isFor && !isAwaitUsing && id3 === "of") {
    skipRE.lastIndex = next3;
    var skipAfterOf = skipRE.exec(this.input);
    next3 = next3 + skipAfterOf[0].length;
    if (this.input.charCodeAt(next3) !== 61 || // Check for ==, === and => operators
    (ch = this.input.charCodeAt(next3 + 1)) === 61 || ch === 62) {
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
        var next3 = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next3);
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
  for (var i$1 = 0, list3 = this.labels; i$1 < list3.length; i$1 += 1) {
    var label2 = list3[i$1];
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
pp$8.parseClassMethod = function(method2, isGenerator, isAsync, allowsDirectSuper) {
  var key = method2.key;
  if (method2.kind === "constructor") {
    if (isGenerator) {
      this.raise(key.start, "Constructor can't be a generator");
    }
    if (isAsync) {
      this.raise(key.start, "Constructor can't be an async method");
    }
  } else if (method2.static && checkKeyName(method2, "prototype")) {
    this.raise(key.start, "Classes may not have a static property named prototype");
  }
  var value = method2.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);
  if (method2.kind === "get" && value.params.length !== 0) {
    this.raiseRecoverable(value.start, "getter should have no params");
  }
  if (method2.kind === "set" && value.params.length !== 1) {
    this.raiseRecoverable(value.start, "setter should have exactly one param");
  }
  if (method2.kind === "set" && value.params[0].type === "RestElement") {
    this.raiseRecoverable(value.params[0].start, "Setter cannot use rest params");
  }
  return this.finishNode(method2, "MethodDefinition");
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
  var declared2 = ref2.declared;
  var used = ref2.used;
  if (!this.options.checkPrivateFields) {
    return;
  }
  var len = this.privateNameStack.length;
  var parent = len === 0 ? null : this.privateNameStack[len - 1];
  for (var i2 = 0; i2 < used.length; ++i2) {
    var id3 = used[i2];
    if (!hasOwn(declared2, id3.name)) {
      if (parent) {
        parent.used.push(id3);
      } else {
        this.raiseRecoverable(id3.start, "Private field '#" + id3.name + "' must be declared in an enclosing class");
      }
    }
  }
};
function isPrivateNameConflicted(privateNameMap, element) {
  var name = element.key.name;
  var curr = privateNameMap[name];
  var next3 = "true";
  if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
    next3 = (element.static ? "s" : "i") + element.kind;
  }
  if (curr === "iget" && next3 === "iset" || curr === "iset" && next3 === "iget" || curr === "sget" && next3 === "sset" || curr === "sset" && next3 === "sget") {
    privateNameMap[name] = "true";
    return false;
  } else if (!curr) {
    privateNameMap[name] = next3;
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
      for (var i2 = 0, list3 = node.specifiers; i2 < list3.length; i2 += 1) {
        var spec = list3[i2];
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
    for (var i2 = 0, list3 = pat.properties; i2 < list3.length; i2 += 1) {
      var prop = list3[i2];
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
  for (var i2 = 0, list3 = decls; i2 < list3.length; i2 += 1) {
    var decl = list3[i2];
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
  var nodes2 = [], first = true;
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
    nodes2.push(this.parseExportSpecifier(exports$1));
  }
  return nodes2;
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
  var nodes2 = [], first = true;
  if (this.type === types$1.name) {
    nodes2.push(this.parseImportDefaultSpecifier());
    if (!this.eat(types$1.comma)) {
      return nodes2;
    }
  }
  if (this.type === types$1.star) {
    nodes2.push(this.parseImportNamespaceSpecifier());
    return nodes2;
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
    nodes2.push(this.parseImportSpecifier());
  }
  return nodes2;
};
pp$8.parseWithClause = function() {
  var nodes2 = [];
  if (!this.eat(types$1._with)) {
    return nodes2;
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
    nodes2.push(attr);
  }
  return nodes2;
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
        for (var i2 = 0, list3 = node.properties; i2 < list3.length; i2 += 1) {
          var prop = list3[i2];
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
      for (var i2 = 0, list3 = expr.properties; i2 < list3.length; i2 += 1) {
        var prop = list3[i2];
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
      var id3 = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id3.name === "async" && !this.canInsertSemicolon() && this.type === types$1._function) {
        this.overrideContext(types.f_expr);
        this.next();
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit);
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow)) {
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id3], false, forInit);
        }
        if (this.options.ecmaVersion >= 8 && id3.name === "async" && this.type === types$1.name && !containsEsc && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id3 = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow)) {
            this.unexpected();
          }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id3], true, forInit);
        }
      }
      return id3;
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
      var start2 = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
      if (refDestructuringErrors) {
        if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr)) {
          refDestructuringErrors.parenthesizedAssign = start2;
        }
        if (refDestructuringErrors.parenthesizedBind < 0) {
          refDestructuringErrors.parenthesizedBind = start2;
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
    var start2 = prop.value.start;
    if (prop.kind === "get") {
      this.raiseRecoverable(start2, "getter should have no params");
    } else {
      this.raiseRecoverable(start2, "setter should have exactly one param");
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
  for (var i2 = 0, list3 = params; i2 < list3.length; i2 += 1) {
    var param = list3[i2];
    if (param.type !== "Identifier") {
      return false;
    }
  }
  return true;
};
pp$5.checkParams = function(node, allowDuplicates) {
  var nameHash = /* @__PURE__ */ Object.create(null);
  for (var i2 = 0, list3 = node.params; i2 < list3.length; i2 += 1) {
    var param = list3[i2];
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
  var start2 = ref2.start;
  var end = ref2.end;
  var name = ref2.name;
  if (this.inGenerator && name === "yield") {
    this.raiseRecoverable(start2, "Cannot use 'yield' as identifier inside a generator");
  }
  if (this.inAsync && name === "await") {
    this.raiseRecoverable(start2, "Cannot use 'await' as identifier inside an async function");
  }
  var isArgumentsID = name === "arguments" && !(start2 === this.statementStart && this.type === types$1.colon);
  if (!(this.currentThisScope().flags & SCOPE_VAR) && isArgumentsID) {
    this.raiseRecoverable(start2, "Cannot use 'arguments' in class field initializer");
  }
  if (this.inClassStaticBlock && (isArgumentsID || name === "await")) {
    this.raise(start2, "Cannot use " + name + " in class static initialization block");
  }
  if (this.keywords.test(name)) {
    this.raise(start2, "Unexpected keyword '" + name + "'");
  }
  if (this.options.ecmaVersion < 6 && this.input.slice(start2, end).indexOf("\\") !== -1) {
    return;
  }
  var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
  if (re.test(name)) {
    if (!this.inAsync && name === "await") {
      this.raiseRecoverable(start2, "Cannot use keyword 'await' outside an async function");
    }
    this.raiseRecoverable(start2, "The keyword '" + name + "' is reserved");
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
pp$3.checkLocalExport = function(id3) {
  if (this.scopeStack[0].lexical.indexOf(id3.name) === -1 && this.scopeStack[0].var.indexOf(id3.name) === -1) {
    this.undefinedExports[id3.name] = id3;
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
RegExpValidationState.prototype.reset = function reset(start2, pattern, flags) {
  var unicodeSets = flags.indexOf("v") !== -1;
  var unicode = flags.indexOf("u") !== -1;
  this.start = start2 | 0;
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
  var next3 = s.charCodeAt(i2 + 1);
  return next3 >= 56320 && next3 <= 57343 ? (c << 10) + next3 - 56613888 : c;
};
RegExpValidationState.prototype.nextIndex = function nextIndex(i2, forceU) {
  if (forceU === void 0) forceU = false;
  var s = this.source;
  var l = s.length;
  if (i2 >= l) {
    return l;
  }
  var c = s.charCodeAt(i2), next3;
  if (!(forceU || this.switchU) || c <= 55295 || c >= 57344 || i2 + 1 >= l || (next3 = s.charCodeAt(i2 + 1)) < 56320 || next3 > 57343) {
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
  for (var i2 = 0, list3 = chs; i2 < list3.length; i2 += 1) {
    var ch = list3[i2];
    var current3 = this.at(pos, forceU);
    if (current3 === -1 || current3 !== ch) {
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
  var u3 = false;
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
      u3 = true;
    }
    if (flag === "v") {
      v = true;
    }
  }
  if (this.options.ecmaVersion >= 15 && u3 && v) {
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
  for (var i2 = 0, list3 = state.backReferenceNames; i2 < list3.length; i2 += 1) {
    var name = list3[i2];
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
  if (state.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatAtomEscape(state)) {
      return true;
    }
    state.pos = start2;
  }
  return false;
};
pp$1.regexp_eatUncapturingGroup = function(state) {
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
  var ch = 0;
  while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
    state.advance();
  }
  return state.pos !== start2;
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
    var known4 = state.groupNames[state.lastStringValue];
    if (known4) {
      if (trackDisjunction) {
        for (var i2 = 0, list3 = known4; i2 < list3.length; i2 += 1) {
          var altID = list3[i2];
          if (!altID.separatedFrom(state.branchID)) {
            state.raise("Duplicate capture group name");
          }
        }
      } else {
        state.raise("Duplicate capture group name");
      }
    }
    if (trackDisjunction) {
      (known4 || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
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
  var start2 = state.pos;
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
  state.pos = start2;
  return false;
};
function isRegExpIdentifierStart(ch) {
  return isIdentifierStart(ch, true) || ch === 36 || ch === 95;
}
pp$1.regexp_eatRegExpIdentifierPart = function(state) {
  var start2 = state.pos;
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
  state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
  if (state.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatControlLetter(state)) {
      return true;
    }
    state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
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
  state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
    var start2 = state.pos;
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
    if (start2 !== state.pos) {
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
    if (start2 !== state.pos) {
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
  }
  if (state.eat(
    92
    /* \ */
  )) {
    var result$1 = this.regexp_eatCharacterClassEscape(state);
    if (result$1) {
      return result$1;
    }
    state.pos = start2;
  }
  return null;
};
pp$1.regexp_eatClassStringDisjunction = function(state) {
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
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
  var start2 = state.pos;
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
    state.pos = start2;
  }
  return false;
};
pp$1.regexp_eatDecimalDigits = function(state) {
  var start2 = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isDecimalDigit(ch = state.current())) {
    state.lastIntValue = 10 * state.lastIntValue + (ch - 48);
    state.advance();
  }
  return state.pos !== start2;
};
function isDecimalDigit(ch) {
  return ch >= 48 && ch <= 57;
}
pp$1.regexp_eatHexDigits = function(state) {
  var start2 = state.pos;
  var ch = 0;
  state.lastIntValue = 0;
  while (isHexDigit(ch = state.current())) {
    state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
    state.advance();
  }
  return state.pos !== start2;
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
  var start2 = state.pos;
  state.lastIntValue = 0;
  for (var i2 = 0; i2 < length; ++i2) {
    var ch = state.current();
    if (!isHexDigit(ch)) {
      state.pos = start2;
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
  var next3 = this.input.charCodeAt(pos + 1);
  return next3 <= 56319 || next3 >= 57344 ? code2 : (code2 << 10) + next3 - 56613888;
};
pp.fullCharCodeAtPos = function() {
  return this.fullCharCodeAt(this.pos);
};
pp.skipBlockComment = function() {
  var startLoc = this.options.onComment && this.curPosition();
  var start2 = this.pos, end = this.input.indexOf("*/", this.pos += 2);
  if (end === -1) {
    this.raise(this.pos - 2, "Unterminated comment");
  }
  this.pos = end + 2;
  if (this.options.locations) {
    for (var nextBreak = void 0, pos = start2; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1; ) {
      ++this.curLine;
      pos = this.lineStart = nextBreak;
    }
  }
  if (this.options.onComment) {
    this.options.onComment(
      true,
      this.input.slice(start2 + 2, end),
      start2,
      this.pos,
      startLoc,
      this.curPosition()
    );
  }
};
pp.skipLineComment = function(startSkip) {
  var start2 = this.pos;
  var startLoc = this.options.onComment && this.curPosition();
  var ch = this.input.charCodeAt(this.pos += startSkip);
  while (this.pos < this.input.length && !isNewLine(ch)) {
    ch = this.input.charCodeAt(++this.pos);
  }
  if (this.options.onComment) {
    this.options.onComment(
      false,
      this.input.slice(start2 + startSkip, this.pos),
      start2,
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
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (next3 >= 48 && next3 <= 57) {
    return this.readNumber(true);
  }
  var next22 = this.input.charCodeAt(this.pos + 2);
  if (this.options.ecmaVersion >= 6 && next3 === 46 && next22 === 46) {
    this.pos += 3;
    return this.finishToken(types$1.ellipsis);
  } else {
    ++this.pos;
    return this.finishToken(types$1.dot);
  }
};
pp.readToken_slash = function() {
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (this.exprAllowed) {
    ++this.pos;
    return this.readRegexp();
  }
  if (next3 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.slash, 1);
};
pp.readToken_mult_modulo_exp = function(code2) {
  var next3 = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  var tokentype = code2 === 42 ? types$1.star : types$1.modulo;
  if (this.options.ecmaVersion >= 7 && code2 === 42 && next3 === 42) {
    ++size2;
    tokentype = types$1.starstar;
    next3 = this.input.charCodeAt(this.pos + 2);
  }
  if (next3 === 61) {
    return this.finishOp(types$1.assign, size2 + 1);
  }
  return this.finishOp(tokentype, size2);
};
pp.readToken_pipe_amp = function(code2) {
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (next3 === code2) {
    if (this.options.ecmaVersion >= 12) {
      var next22 = this.input.charCodeAt(this.pos + 2);
      if (next22 === 61) {
        return this.finishOp(types$1.assign, 3);
      }
    }
    return this.finishOp(code2 === 124 ? types$1.logicalOR : types$1.logicalAND, 2);
  }
  if (next3 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(code2 === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1);
};
pp.readToken_caret = function() {
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (next3 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.bitwiseXOR, 1);
};
pp.readToken_plus_min = function(code2) {
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (next3 === code2) {
    if (next3 === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
      this.skipLineComment(3);
      this.skipSpace();
      return this.nextToken();
    }
    return this.finishOp(types$1.incDec, 2);
  }
  if (next3 === 61) {
    return this.finishOp(types$1.assign, 2);
  }
  return this.finishOp(types$1.plusMin, 1);
};
pp.readToken_lt_gt = function(code2) {
  var next3 = this.input.charCodeAt(this.pos + 1);
  var size2 = 1;
  if (next3 === code2) {
    size2 = code2 === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
    if (this.input.charCodeAt(this.pos + size2) === 61) {
      return this.finishOp(types$1.assign, size2 + 1);
    }
    return this.finishOp(types$1.bitShift, size2);
  }
  if (next3 === 33 && code2 === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45) {
    this.skipLineComment(4);
    this.skipSpace();
    return this.nextToken();
  }
  if (next3 === 61) {
    size2 = 2;
  }
  return this.finishOp(types$1.relational, size2);
};
pp.readToken_eq_excl = function(code2) {
  var next3 = this.input.charCodeAt(this.pos + 1);
  if (next3 === 61) {
    return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2);
  }
  if (code2 === 61 && next3 === 62 && this.options.ecmaVersion >= 6) {
    this.pos += 2;
    return this.finishToken(types$1.arrow);
  }
  return this.finishOp(code2 === 61 ? types$1.eq : types$1.prefix, 1);
};
pp.readToken_question = function() {
  var ecmaVersion2 = this.options.ecmaVersion;
  if (ecmaVersion2 >= 11) {
    var next3 = this.input.charCodeAt(this.pos + 1);
    if (next3 === 46) {
      var next22 = this.input.charCodeAt(this.pos + 2);
      if (next22 < 48 || next22 > 57) {
        return this.finishOp(types$1.questionDot, 2);
      }
    }
    if (next3 === 63) {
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
      var next3 = this.input.charCodeAt(this.pos + 1);
      if (next3 === 120 || next3 === 88) {
        return this.readRadixNumber(16);
      }
      if (this.options.ecmaVersion >= 6) {
        if (next3 === 111 || next3 === 79) {
          return this.readRadixNumber(8);
        }
        if (next3 === 98 || next3 === 66) {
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
  var escaped, inClass, start2 = this.pos;
  for (; ; ) {
    if (this.pos >= this.input.length) {
      this.raise(start2, "Unterminated regular expression");
    }
    var ch = this.input.charAt(this.pos);
    if (lineBreak.test(ch)) {
      this.raise(start2, "Unterminated regular expression");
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
  var pattern = this.input.slice(start2, this.pos);
  ++this.pos;
  var flagsStart = this.pos;
  var flags = this.readWord1();
  if (this.containsEsc) {
    this.unexpected(flagsStart);
  }
  var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
  state.reset(start2, pattern, flags);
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
  var start2 = this.pos, total = 0, lastCode = 0;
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
  if (this.pos === start2 || len != null && this.pos - start2 !== len) {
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
  var start2 = this.pos;
  this.pos += 2;
  var val = this.readInt(radix);
  if (val == null) {
    this.raise(this.start + 2, "Expected number in radix " + radix);
  }
  if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
    val = stringToBigInt(this.input.slice(start2, this.pos));
    ++this.pos;
  } else if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  return this.finishToken(types$1.num, val);
};
pp.readNumber = function(startsWithDot) {
  var start2 = this.pos;
  if (!startsWithDot && this.readInt(10, void 0, true) === null) {
    this.raise(start2, "Invalid number");
  }
  var octal = this.pos - start2 >= 2 && this.input.charCodeAt(start2) === 48;
  if (octal && this.strict) {
    this.raise(start2, "Invalid number");
  }
  var next3 = this.input.charCodeAt(this.pos);
  if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next3 === 110) {
    var val$1 = stringToBigInt(this.input.slice(start2, this.pos));
    ++this.pos;
    if (isIdentifierStart(this.fullCharCodeAtPos())) {
      this.raise(this.pos, "Identifier directly after number");
    }
    return this.finishToken(types$1.num, val$1);
  }
  if (octal && /[89]/.test(this.input.slice(start2, this.pos))) {
    octal = false;
  }
  if (next3 === 46 && !octal) {
    ++this.pos;
    this.readInt(10);
    next3 = this.input.charCodeAt(this.pos);
  }
  if ((next3 === 69 || next3 === 101) && !octal) {
    next3 = this.input.charCodeAt(++this.pos);
    if (next3 === 43 || next3 === 45) {
      ++this.pos;
    }
    if (this.readInt(10) === null) {
      this.raise(start2, "Invalid number");
    }
  }
  if (isIdentifierStart(this.fullCharCodeAtPos())) {
    this.raise(this.pos, "Identifier directly after number");
  }
  var val = stringToNumber(this.input.slice(start2, this.pos), octal);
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
var time = () => globalThis.performance ? performance.now() : Date.now();
var spin = () => {
  const t = time();
  let x = 1;
  for (let i2 = 0; i2 < 2e5; i2++) x = (x * 31 + i2) % 1000003;
  return time() - t + (x < 0 ? 1 : 0);
};
var quickest = Infinity;
var asked = -Infinity;
var factor = 1;
function slowness() {
  if (Date.now() - asked < 1e3) return factor;
  let sum3 = 0;
  for (let i2 = 0; i2 < 16; i2++) {
    const t = spin();
    sum3 += t;
    quickest = Math.min(quickest, t);
  }
  const s = sum3 / 16 / Math.max(quickest, 0.01);
  asked = Date.now();
  factor = s < 1.25 ? 1 : Math.min(s, 2);
  return factor;
}
var known = 0;
var more = 0;
function past(end, span = 2500) {
  if (end === Infinity || Date.now() <= end) return false;
  if (known !== end) {
    known = end;
    more = (slowness() - 1) * span;
  }
  return Date.now() > end + more;
}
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
var late = () => past(until, EDIT);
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
  let busy = 0, at3 = Date.now(), ran = spent(), looked = 0, most2 = LOAD;
  if (quickest === Infinity) for (let i2 = 0; i2 < 4; i2++) quickest = Math.min(quickest, spin());
  return {
    // Time between two events of a page is not work, so one stretch never counts for much.
    look() {
      const now2 = Date.now();
      if (late()) throw new TooLong();
      if (now2 - at3 < 40) return;
      const cpu = spent();
      busy += Math.min(now2 - at3, cpu - ran, 500);
      at3 = now2;
      ran = cpu;
      if (busy > most2 && (most2 > LOAD || busy > (most2 = LOAD * slowness()))) throw new Error(`Stopped: following every step of this program takes more than ${LOAD / 1e3} seconds.`);
      if (now2 - looked > 100) {
        looked = now2;
        const f = full();
        if (f > 0.6) trail.deep = SHALLOW;
        if (f > 0.85) throw new Error("Stopped: following every step of this program takes too much memory.");
      }
    },
    fresh() {
      busy = 0;
      most2 = LOAD;
      at3 = Date.now();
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
function copy(p, add2, drop2) {
  const src = typeof p === "string" ? p : source.call(p), flags = (typeof p === "string" ? "" : flagsOf(p)).replace(drop2, "") + add2, key = flags + "/" + src;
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
function spans(p, text, at3, whole2) {
  const c = copy(p, "dy", /[gy]/g), m = c && from(c, text, at3);
  return m && m[0] === whole2 ? m.indices : [[at3, at3 + whole2.length]];
}
function trace(m, groups, p, text, at3, cut2) {
  const s = typeof p === "string" ? [[at3, at3 + m[0].length]] : spans(p, text, at3, m[0]);
  const one2 = (x, r) => r && x === text.slice(r[0], r[1]) ? cut2(r[0], r[1]) : x;
  for (let i2 = 0; i2 < m.length; i2++) m[i2] = one2(m[i2], s[i2]);
  if (groups && s.groups) for (const k of Object.keys(s.groups)) groups[k] = one2(groups[k], s.groups[k]);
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
  let at3 = 0, m;
  while (out.length < found.length && (m = from(c, text, at3))) {
    if (m[0] !== found[out.length]) return found;
    out.push(cut2(m.index, m.index + m[0].length));
    at3 = m[0] ? c.lastIndex : next(c, text, c.lastIndex);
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
function splitAt(parts2, p, text, cut2) {
  const c = copy(p, "dg", /[gy]/g), out = [], limit = parts2.length;
  if (!c || !text) return text ? parts2 : parts2.map(() => cut2(0, 0));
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
  return parts2.map((x, i2) => {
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
  for (const [id3, ref2] of last % 50 ? [] : homes) if (!ref2.deref()) homes.delete(id3);
  const h = { id: ++last, source: source2 };
  homes.set(h.id, new WeakRef(h));
  return h;
}
var noteFor = (h, start2, end) => `/*${SIGN}${h.id}:${start2}-${end}*/`;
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
var alive = /* @__PURE__ */ new Set();
var before = null;
var inside = false;
var posed = { toString() {
  if (inside) return Reflect.apply(native, this, arguments);
  inside = true;
  try {
    const was = before?.value ?? native, f = this === posed ? was : stands.get(this) ?? this;
    const text = Reflect.apply(was, f, arguments), at3 = typeof text === "string" && spot(text);
    return at3 ? at3.home.source.slice(at3.start, at3.end) : text;
  } finally {
    inside = false;
  }
} }.toString;
var now = () => Object.getOwnPropertyDescriptor(FP, "toString");
function pose() {
  const own8 = {}, d = now();
  if (!d || typeof d.value !== "function" || !d.configurable && !d.writable) return () => {
  };
  if (!alive.size) before = d;
  if (d.value !== posed && (!alive.size || written(d.value))) Object.defineProperty(FP, "toString", { ...before, value: posed });
  alive.add(own8);
  return () => {
    if (!alive.delete(own8) || alive.size) return;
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
  const at3 = [0], was = dec(raw);
  let i2 = 0;
  while (i2 < raw.length) {
    i2 += raw[i2] !== "\\" ? 1 : raw[i2 + 1] === "u" ? 6 : 2;
    at3.push(i2);
  }
  let s = 0, e = 0;
  while (s < was.length && s < text.length && was[s] === text[s]) s++;
  while (e < was.length - s && e < text.length - s && was[was.length - 1 - e] === text[text.length - 1 - e]) e++;
  const out = raw.slice(0, at3[s]) + enc(text.slice(s, text.length - e)) + raw.slice(at3[was.length - e]);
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
function through(way2, n, v) {
  if (n.t === "k") return K(v);
  if (n.t === "fmt" && n.v === v) return n;
  if (n.t === "map" && n.way !== way2 && n.src.v === v) return n.src;
  return mk("map", v, { src: n, way: way2, ...WAYS[way2] });
}
function recode(way2, n, v) {
  const ps = flat(n);
  if (ps.length > 1) {
    try {
      const vs = ps.map((p) => WAYS[way2].f(p.v));
      if (vs.join("") === v) return cat(ps.map((p, i2) => through(way2, p, vs[i2])));
    } catch {
    }
  }
  return through(way2, ps.length === 1 ? ps[0] : n, v);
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
function revive(holder, reviver, notes2, invoke) {
  const go = (h, k, note2) => {
    const v = h[k], asWritten = !!note2 && Object.is(note2.v, u(v));
    if (open(v)) {
      const kids5 = asWritten ? notes2.get(v) : null;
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
  return go(holder, "", notes2.get(holder).get(""));
}
function traceParse(x, reviver, invoke) {
  const s = u(x), root3 = { "": JSON.parse(s) }, revives = typeof reviver === "function", traced2 = isNode(x);
  if (!traced2 && !revives) return root3[""];
  walk(s, root3, (o, k, v, a, b) => {
    if (!traced2 || typeof v !== "string" && typeof v !== "number" || !own2(o, k) || !Object.is(u(o[k]), v)) return;
    if (typeof v === "number") {
      const n2 = slice(x, a, b);
      if (n2.t !== "k") o[k] = parsedNumber(n2, v);
      return;
    }
    const n = v === "" && (x.t === "lit" || x.t === "sub") ? mk("sub", "", x.t === "sub" ? { src: x.src, s: x.s + a + 1, e: x.s + a + 1 } : { src: x, s: a + 1, e: a + 1 }) : slice(x, a + 1, b - 1);
    if (n.t !== "k") o[k] = recode("dec", n, v);
  });
  if (!revives) return root3[""];
  const notes2 = /* @__PURE__ */ new Map(), note2 = (o, k, r) => {
    let m = notes2.get(o);
    if (!m) notes2.set(o, m = /* @__PURE__ */ new Map());
    m.set(String(k), r);
  };
  const objects = [root3];
  while (objects.length) {
    const o = objects.pop();
    notes2.set(o, notes2.get(o) || /* @__PURE__ */ new Map());
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (open(v)) {
        note2(o, k, { v });
        objects.push(v);
      }
    }
  }
  walk(s, root3, (o, k, v, a, b) => {
    if (own2(o, k) && Object.is(u(o[k]), v)) note2(o, k, { v, src: traced2 ? slice(x, a, b) : s.slice(a, b) });
  });
  return revive(root3, reviver, notes2, invoke);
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
function picker(list3) {
  const keys = [...new Set(list3.map((k) => typeof k === "string" || typeof k === "number" || k instanceof String || k instanceof Number ? String(k) : null).filter((k) => k !== null))];
  if (Object.keys(Object.fromEntries(keys.map((k) => [k, 0]))).some((k, i2) => k !== keys[i2])) return null;
  const made3 = /* @__PURE__ */ new Map();
  return (v) => {
    if (!open(v) || Array.isArray(v) || v instanceof String || v instanceof Number || v instanceof Boolean || Object.prototype.toString.call(v) === "[object BigInt]" || JSON.isRawJSON?.(v)) return v;
    if (made3.has(v)) return made3.get(v);
    const o = Object.create(Object.getPrototypeOf(v));
    made3.set(v, o);
    for (const k of keys) Object.defineProperty(o, k, { value: v[k], enumerable: true });
    return o;
  };
}
function traceStringify(a, invoke) {
  const tag = `@bw${salt}${++calls}:`, found = [];
  const mark2 = (v) => !isNode(v) ? v : typeof v.v === "string" || typeof v.v === "number" || typeof v.v === "boolean" ? tag + (found.push(v) - 1) + "@" : v.v;
  let by = a[1], hold2 = (x) => x, r;
  const seen2 = (o, k, v) => {
    const d = typeof v === "string" && open(o) && !wraps.has(o) ? Object.getOwnPropertyDescriptor(o, k)?.value : null;
    if (!open(d) || wraps.has(d) || !(d instanceof Date) || d.toJSON !== toJSON || d.toISOString !== toISOString) return v;
    const n = invoke(toISOString, d, []);
    return isNode(n) && n.v === v ? n : v;
  };
  if (typeof by === "function") r = function(k, v) {
    return mark2(invoke(by, this, [k, seen2(this, k, v)]));
  };
  else if (Array.isArray(by)) {
    by = by.map(u);
    const pick = picker(by);
    if (pick) r = function(k, v) {
      return pick(mark2(seen2(this, k, v)));
    };
    else {
      r = by;
      hold2 = mark2;
    }
  } else r = function(k, v) {
    return mark2(seen2(this, k, v));
  };
  const was = N.hold;
  let out;
  N.hold = hold2;
  try {
    out = JSON.stringify(a[0], r, u(a[2]));
  } finally {
    N.hold = was;
  }
  if (out === void 0 || !found.length) return out;
  const parts2 = out.split(new RegExp(`"${tag}(\\d+)@"`)), all4 = [];
  parts2.forEach((p, i2) => {
    if (i2 % 2) all4.push(...written2(found[p]));
    else if (p) all4.push(p);
  });
  return all4.some(isNode) ? cat(all4) : all4.join("");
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
function strip(x, plain2, kept2) {
  if (isNode(x)) return x.v;
  if (!open(x)) return x;
  if (plain2.has(x)) return plain2.get(x);
  const map = x instanceof Map, set2 = x instanceof Set, arr = Array.isArray(x);
  if (wraps.has(x) || !map && !set2 && !arr && !ordinary(x)) return x;
  if (Object.prototype.toString.call(x) === "[object Arguments]") return deep(x);
  const copy2 = map ? /* @__PURE__ */ new Map() : set2 ? /* @__PURE__ */ new Set() : arr ? new Array(x.length) : {}, note2 = [];
  plain2.set(x, copy2);
  if (map) for (const [k, v] of Map.prototype.entries.call(x)) {
    note2.push([k, v]);
    copy2.set(strip(k, plain2, kept2), strip(v, plain2, kept2));
  }
  else if (set2) for (const v of Set.prototype.values.call(x)) {
    note2.push([v, v]);
    copy2.add(strip(v, plain2, kept2));
  }
  else for (const k of Object.keys(x)) {
    const v = x[k];
    note2.push([k, v]);
    Object.defineProperty(copy2, k, { value: strip(v, plain2, kept2), writable: true, enumerable: true, configurable: true });
  }
  kept2.set(x, note2);
  return copy2;
}
function restore(x, clone, kept2, done) {
  const note2 = open(x) && !done.has(x) && kept2.get(x);
  if (!note2 || !open(clone)) return;
  done.add(x);
  if (clone instanceof Map) {
    const now2 = [...clone];
    note2.forEach(([k, v], i2) => {
      restore(k, now2[i2][0], kept2, done);
      if (!isNode(v)) restore(v, now2[i2][1], kept2, done);
      else if (Object.is(now2[i2][1], v.v)) clone.set(now2[i2][0], v);
    });
  } else if (clone instanceof Set) {
    const now2 = [...clone];
    note2.forEach(([v], i2) => restore(v, now2[i2], kept2, done));
  } else for (const [k, v] of note2) if (own2(clone, k)) {
    if (!isNode(v)) restore(v, clone[k], kept2, done);
    else if (Object.is(clone[k], v.v)) clone[k] = v;
  }
}
function traceClone(f, self, a) {
  if (!a.length) return f.call(self);
  const x = a[0], kept2 = /* @__PURE__ */ new Map(), clone = f.call(self, strip(x, /* @__PURE__ */ new Map(), kept2), ...a.slice(1).map((y) => deep(y)));
  if (isNode(x)) return x;
  restore(x, clone, kept2, /* @__PURE__ */ new Set());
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
  const notes2 = /* @__PURE__ */ new WeakMap();
  const sound = (kind, n) => n instanceof N && typeof n.v === (kind.startsWith("Big") ? "bigint" : "number");
  function write(buf, i2, kind, low, n) {
    let s = notes2.get(buf);
    const good = sound(kind, n), size2 = KINDS[kind];
    if (!good && !s) return;
    if (!s) notes2.set(buf, s = { at: [], one: size2 });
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
  function read4(buf, i2, kind, low, v) {
    const s = notes2.get(buf);
    if (!s) return v;
    const size2 = KINDS[kind], r = s.at[i2];
    if (r && r.size === size2 && r.kind === kind && (size2 === 1 || r.low === low)) {
      const same3 = Object.is(r.n.v, v);
      if (!same3 && !Object.is(FITS[kind](r.n.v), v)) return v;
      if (same3 && !tells) return r.n;
      return r.out?.v === v ? r.out : r.out = mk("fn", v, { args: [r.n], f: FITS[kind], fits: LIMITS[kind], kind });
    }
    const all4 = [];
    if (s.one === size2 && i2 % size2 === 0) {
      if (r) all4.push(r);
    } else for (let j = Math.max(i2 - 7, 0); j < i2 + size2; j++) {
      const r2 = s.at[j];
      if (r2 && j + r2.size > i2) all4.push(r2);
    }
    if (!all4.length) return v;
    const base = new Uint8Array(buf, i2, size2).slice();
    const f = (...xs) => {
      const out = base.slice();
      all4.forEach((r2, k) => {
        store(r2.kind, xs[k], r2.low);
        for (let j = 0; j < r2.size; j++) {
          const to = r2.i + j - i2;
          if (to >= 0 && to < size2) out[to] = room[j];
        }
      });
      room.set(out);
      return fetch(kind, low);
    };
    return Object.is(f(...all4.map((r2) => r2.n.v)), v) ? mk("fn", v, { args: all4.map((r2) => r2.n), f }) : v;
  }
  return {
    write,
    read: read4,
    has: (buf) => notes2.has(buf),
    forget: (buf) => notes2.delete(buf),
    /** A new buffer that starts with a copy of these bytes. */
    copy(from2, start2, to) {
      const s = notes2.get(from2);
      if (s) {
        for (const r of s.at) if (r && r.i >= start2 && r.i + r.size <= start2 + to.byteLength) write(to, r.i - start2, r.kind, r.low, r.n);
      }
    }
  };
}
function byteMethods({ G, def, plain: plain2, bytes, put: put4, at: at3, invoke, letter, code: code2, op: op2, cat: cat2 }) {
  const DV = DataView.prototype, has2 = (x) => x instanceof N, index = (x) => Math.trunc(u(x)) || 0;
  for (const kind of Object.keys(KINDS)) if (DV["set" + kind]) {
    def(DV, "set" + kind, (self, a, s, f) => {
      f.apply(self, a.map(plain2));
      if (has2(a[1]) || bytes.has(self.buffer)) bytes.write(self.buffer, self.byteOffset + index(a[0]), kind, !!u(a[2]), a[1]);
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
      const v = f.apply(self, a.map(plain2)), n = at3(a[0], index(a[1]));
      return u(n) === v ? n : v;
    });
    def(Atomics, "store", (self, a, s, f) => {
      const v = f.apply(self, a.map(plain2));
      put4(a[0], index(a[1]), a[2]);
      return has2(a[2]) && a[2].v === v ? a[2] : v;
    });
    def(Atomics, "add sub and or xor exchange compareExchange", (self, a, s, f, k) => {
      const i2 = index(a[1]), old = at3(a[0], i2), v = f.apply(self, a.map(plain2));
      if (k === "compareExchange") {
        if (v === plain2(a[2])) put4(a[0], i2, a[3]);
      } else put4(a[0], i2, k === "exchange" ? a[2] : op2(how[k], old, a[2]));
      return u(old) === v ? old : v;
    });
  }
  def(G.TextEncoder?.prototype, "encode", (self, a, s, f) => {
    const r = f.apply(self, a.map(plain2)), n = a[0];
    if (!has2(n) || typeof n.v !== "string" || r.length > 1e4) return r;
    let i2 = 0, k = 0;
    for (const c of n.v) {
      const x = c.codePointAt(0);
      if (x < 128) {
        const l = code2(n, i2, x);
        if (l) put4(r, k, l);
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
      const x = c.codePointAt(0), n = x < 128 && at3(from2, k);
      out.push(has2(n) && n.v === x ? letter(n) : c);
      k += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4;
    }
    const all4 = out.some(has2) && cat2(out);
    return all4 && all4.v === r ? all4 : r;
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
var as = (x, like3) => x === null || x === void 0 ? null : typeof x === typeof like3 ? x : isBig(like3) ? Number.isFinite(x) ? BigInt(Math.round(x)) : null : Math.abs(Number(x)) <= Number.MAX_SAFE_INTEGER ? Number(x) : null;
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
  const at3 = (x) => {
    const v = room2() ? run2(as(x, x0)) : void 0;
    return typeof v === "bigint" || typeof v === "number" && v === v ? v < target ? -1 : v > target ? 1 : 0 : null;
  };
  const start2 = BigInt(x0), s0 = at3(start2);
  if (!s0) return null;
  for (const dir of [1n, -1n]) {
    let near2 = start2, d = 1n, s = at3(start2 + dir);
    if (s === s0) {
      const a = run2(as(start2, x0)), b = run2(as(start2 + dir, x0));
      if (typeof a !== typeof b || (s0 < 0 ? b < a : b > a)) continue;
    }
    while (s === s0 && d < 1n << 1100n) {
      near2 = start2 + dir * d;
      d *= 2n;
      s = at3(start2 + dir * d);
    }
    if (s === null) continue;
    let far = start2 + dir * d;
    while (s && abs(far - near2) > 1n) {
      const m = (near2 + far) / 2n, h = at3(m);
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
var known2 = /* @__PURE__ */ new WeakMap();
function look(f) {
  let k = known2.get(f);
  if (k) return k;
  const show3 = (x) => plainSigns(attempt2(() => f(x)) ?? "");
  k = { base: 10, zero: 48, dec: null, group: null };
  known2.set(f, k);
  if (show3(10) !== "10") {
    for (let r = 2; r <= 36; r++) if (show3(r) === "10" && show3(r * r + 1) === "101") {
      k.base = r;
      return k;
    }
  }
  const one2 = show3(1);
  if (!/\d/.test(one2)) {
    const d = one2.match(/\p{Nd}/gu);
    if (d) k.zero = Math.max(...d.map((c) => c.codePointAt(0))) - 1;
  }
  const between = (x) => (latin(show3(x), k).match(/\d[^\d\p{L}]+(?=\d)/gu) || []).map((s) => s.slice(1)).filter((s) => s.length === 1);
  k.power = latin(one2, k).match(/^\D*1(?:[^\d\p{L}]0+)?(\D*[\p{L}\p{S}](?:10\^?)?)0\D*$/u)?.[1];
  const js = /^1(\.0+)?e\+21$/.test(show3(1e21));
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
  const [whole2, part = "", more3] = k.dec ? m[2].split(k.dec) : [m[2]];
  if (more3 !== void 0 || /\D/.test(part)) return null;
  return { before: m[1], whole: whole2, part, exp: m[3] === void 0 ? null : +m[3], after: m[4] };
}
var three = /^[1-9]\d{0,2}(\D\d{3})+$/;
function agree(t, p, k, drop2) {
  const digits6 = (s) => k.group ? s.split(k.group).join("") : s;
  const sides = (a, b) => a === b || a === b.replace(/ /g, "") || drop2 && a === b.replace(/[^-+()]/g, "");
  return t.exp === p.exp && t.part.replace(/0+$/, "") === p.part.replace(/0+$/, "") && sides(t.before, p.before) && sides(t.after, p.after) && (t.whole === p.whole || t.whole === "" && p.whole === "0" || digits6(t.whole) === digits6(p.whole) && (digits6(t.whole) === t.whole || digits6(p.whole) === p.whole && three.test(t.whole)));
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
  const k = look(f), show3 = (v) => attempt2(() => f(v));
  if (k.base !== 10) {
    const v = inBase(typed, k.base);
    return Number.isFinite(v) && show3(v) === typed ? { v, shown: typed } : null;
  }
  const t = split(typed, k);
  if (!t) return null;
  const digits6 = (k.group ? t.whole.split(k.group).join("") : t.whole) || "0";
  let near2 = null;
  for (const e of SCALES) for (const sign3 of ["", "-"]) {
    const v = Number(`${sign3}${digits6}.${t.part || 0}e${(t.exp || 0) + e}`), shown3 = Number.isFinite(v) ? show3(v) : void 0;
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
  const read4 = isBig(n.num.v) ? readBig : readBack, r = read4(n.f, text);
  if (r) return goal(r, true);
  const bare4 = text.replace(/^( +|0+)(?=[\da-z])/, "").replace(/ +$/, ""), loose2 = three.test(bare4.split(/[.,](?=\d{1,2}$)/)[0]) ? bare4.replace(/[ '_](?=\d{3})/g, "") : bare4;
  const s = loose2 !== text && read4(n.f, loose2);
  return s ? goal(s, false) : null;
}
function regrouped(parts2, shown3, text, d) {
  let at3 = 0;
  const starts = parts2.map((p) => {
    const x = at3;
    at3 += p.v.length;
    return x;
  });
  for (let i2 = 0; i2 < parts2.length; i2++) {
    const src = parts2[i2].t === "sub" && parts2[i2].s === 0 && parts2[i2].src;
    if (!src || src.t !== "fmt") continue;
    const signs2 = /* @__PURE__ */ new Map();
    let end = parts2[i2].e, last2 = i2, put4 = "", ok = true;
    for (let j = i2 + 1; j < parts2.length && end < src.v.length; j++) {
      const p = parts2[j];
      if (p.t !== "sub" || p.src !== src || p.s < end) {
        put4 += p.v;
        continue;
      }
      const gone = src.v.slice(end, p.s);
      if (!put4 || /\d/.test(put4) || signs2.has(put4) && signs2.get(put4) !== gone) {
        ok = false;
        break;
      }
      signs2.set(put4, gone);
      put4 = "";
      end = p.e;
      last2 = j;
    }
    const from2 = starts[i2], to = starts[last2] + parts2[last2].v.length;
    if (!ok || !signs2.size || end !== src.v.length || d.s < from2 || d.e > to) continue;
    let typed = text.slice(from2, text.length - (shown3.length - to)).replace(/(\d)([., '_])(?=\d{3}(?!\d))/g, (m, a, c) => signs2.has(c) ? m : a);
    typed = typed.split(/(\d+)/).map((s) => signs2.get(s) ?? s).join("");
    const r = (isBig(src.num.v) ? readBig : readBack)(src.f, typed);
    if (r) return [{ num: src.num, target: r.v, accept: (x) => x !== void 0 && attempt2(() => src.f(x)) === r.shown, fair: false }];
  }
  return [];
}
function respell2(text, x, read4, plain2 = String(x)) {
  if (read4.spell) return read4.spell(x, text);
  const good = (s2) => attempt2(() => read4(s2)) === x;
  const decimal = text.replace(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i, () => plain2);
  if (good(decimal) || !isBig(x) && !Number.isInteger(x)) return decimal;
  const mark2 = text.match(/^\s*[-+]?0([xob])/i), r = mark2 ? { x: 16, o: 8, b: 2 }[mark2[1].toLowerCase()] : attempt2(() => read4("10"));
  if (!(r >= 2 && r <= 36) || r === 10) return decimal;
  const digits6 = r > 10 ? "[0-9a-z]+" : "[0-9]+";
  const s = text.replace(new RegExp(`^(\\s*)[-+]?(0[xob])?(${digits6})`, "i"), (m, a, b = "", c) => {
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
var codesFor = (text, names5) => (CODES[names5.resolvedOptions().type]?.() || []).filter((c) => names5.of(c) === text).slice(0, 3);
var real = (p) => p.type !== "literal";
var partOf = (now2, i2, was) => now2?.length === was.length && now2.every((p, j) => p.type === was[j].type && (j === i2 || !real(p) || p.value === was[j].value)) ? now2[i2].value : void 0;
var numberWith = (format, parts2, i2, text) => readBack((x) => format.format(x), parts2.map((p, j) => j === i2 ? text : p.value).join(""))?.v;

// src/evaluate.js
var read = (src) => {
  try {
    return parse3(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true }).body;
  } catch {
    return [];
  }
};
var known3 = /* @__PURE__ */ new Map();
function sum(src, inside5) {
  const key = inside5 + src;
  let e = known3.get(key);
  if (e === void 0) {
    const body = src.length > 5e3 ? [] : read(src).filter((s) => !(inside5 && s.directive) && s.type !== "EmptyStatement");
    e = body.length !== 1 ? null : inside5 ? body[0].type === "ReturnStatement" && body[0].argument : body[0].type === "ExpressionStatement" && body[0].expression;
    if (known3.size > 500) known3.clear();
    known3.set(key, e ||= null);
  }
  return e;
}
function createSums(c) {
  const made3 = /* @__PURE__ */ new WeakMap();
  function again2(v, text, names5, inside5) {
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
          if (names5.has(n.name)) {
            const x = names5.get(n.name);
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
    const ofMath = (n) => n.type === "MemberExpression" && !n.computed && n.object.type === "Identifier" && n.object.name === "Math" && !names5.has("Math");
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
      if (a.every((x) => typeof u(x) === "string")) made3.set(f, { names: a.slice(0, -1).map(u).join(",").split(",").map((s) => s.trim()), text: a.length ? a[a.length - 1] : "" });
      return f;
    },
    made: (f) => made3.has(f),
    called(f, v, a) {
      const m = made3.get(f);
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
function misplaced(n, isLeaf2, x) {
  const slots = isDateOp(n) && SLOTS[n.op.slice(5)];
  return !!slots && n.args.some((a, i2) => {
    const r = slots[i2], less = a.t === "op" && a.op === "-" && a.args[1].v === 1 && isLeaf2(a.args[0]) ? 1 : 0;
    return r && (less || isLeaf2(a)) && a.v >= r[0] && a.v <= r[1] && !(Number.isInteger(x) && x - less >= r[0] && x - less <= r[1]);
  });
}
function trackDates({ N: N2, mk: mk2, op: op2, u: u3, deep: deep2, numeric, prim: plainly3, def, special, invoke, clock }) {
  const isNow = (t) => typeof t === "number" && t >= clock() - 6e4 && t <= clock();
  let any = false;
  const times2 = /* @__PURE__ */ new WeakMap(), time2 = P.getTime;
  const isDate = (x) => {
    try {
      time2.call(x);
      return true;
    } catch {
      return false;
    }
  };
  const now2 = (v, from2) => mk2(from2?.o ? "origin" : "k", v, { now: true, ...from2?.o && { o: from2.o } });
  function current3(root3) {
    if (!(root3 instanceof N2)) return isNow(root3) ? now2(root3) : null;
    const stack = [root3], seen2 = [];
    while (stack.length) {
      const n = stack.pop();
      if (n.past) continue;
      if (n.now || n.o?.now || n.t === "k" && !n.d && isNow(n.v)) {
        for (const x of seen2) x.past = false;
        return n;
      }
      if (seen2.push(n) === 1) n.past = true;
      else if (seen2.length > 40) {
        if (seen2.length === 41) seen2.forEach((x) => {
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
    const n = times2.get(d);
    return n && Object.is(n.v, time2.call(d)) ? n : void 0;
  };
  function keep(d, n, from2, set2) {
    any = true;
    const c = from2.map(current3).find(Boolean);
    if (c) {
      const moved = set2 || c.moved || !from2.includes(c);
      n = now2(time2.call(d), c);
      if (moved) n.moved = true;
    }
    if (n instanceof N2 && Object.is(n.v, time2.call(d))) times2.set(d, n);
    else times2.delete(d);
    return d;
  }
  function read4(n, f, r) {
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
    const p = a.map((x) => deep2(x)), r = f.apply(self, p), n = isDate(self) ? read4(timeOf(self), (t) => f.apply(new D(t), p), r) : r;
    if (n instanceof N2 && k === "getTimezoneOffset") n.zone = true;
    return n;
  });
  const prim = P[Symbol.toPrimitive];
  special.set(prim, (self, a) => {
    const hint = u3(a[0]);
    if (self === null || typeof self !== "object" || !/^(default|string|number)$/.test(hint)) return prim.call(self, hint);
    for (const k of hint === "number" ? ["valueOf", "toString"] : ["toString", "valueOf"]) if (typeof self[k] === "function") {
      const r = invoke(self[k], self, []);
      if (r instanceof N2 || r === null || typeof r !== "object" && typeof r !== "function") return r;
    }
    throw new TypeError("Cannot convert object to primitive value");
  });
  def(P, names(/^set/).join(" "), (self, a, s, f, k) => {
    if (!isDate(self)) return f.apply(self, a.map((x) => deep2(x)));
    const was = timeOf(self), v = time2.call(self), p = a.slice(0, f.length).map(numeric), r = f.apply(self, p.map(u3));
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
      if (isDate(x) && !times2.has(x)) {
        const n = a.length ? timeOf(this.make(a)) : now2(time2.call(x));
        if (n && Object.is(n.v, time2.call(x))) {
          any = true;
          times2.set(x, n);
        }
      }
      return x;
    },
    make(a) {
      if (!a.length) return ((t) => keep(new D(t), now2(t), []))(clock());
      if (a.length > 1) {
        const p = a.slice(0, 7).map(numeric);
        return keep(new D(...p.map(u3)), op2("Date.local", ...p), p);
      }
      if (isDate(a[0])) {
        const n = timeOf(a[0]), d2 = new D(time2.call(a[0]));
        return n ? keep(d2, n, [n]) : d2;
      }
      const x = plainly3(a[0]), v = u3(x), d = new D(v);
      return typeof v === "string" || typeof v === "number" ? keep(d, op2(typeof v === "string" ? "Date.parse" : "Date.at", x), [x]) : d;
    },
    /** What an Intl.DateTimeFormat makes of a date. */
    format(v, k, a) {
      const x = a[0], n = x === void 0 ? now2(clock()) : x instanceof N2 ? x : typeof x === "object" && x !== null && isDate(x) ? timeOf(x) : void 0;
      const plain2 = x === void 0 ? clock() : u3(x), r = v[k](plain2);
      if (!n || typeof n.v !== "number") return r;
      return k === "format" ? read4(n, (t) => v.format(t), r) : r.map((p, i2) => ({ ...p, value: read4(n, (t) => v.formatToParts(t)[i2]?.value, p.value) }));
    },
    /** names[d.getDay()]: which word is shown depends on the date, so keep both. */
    pick(list3, k, x) {
      if (!any) return x;
      const v = u3(x);
      return typeof v === "string" && Array.isArray(list3) && list3.length < 400 && reads2(k) ? mk2("pick", v, { args: [k, x instanceof N2 ? x : mk2("k", x)], list: list3.map(u3) }) : x;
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
  const re = /&(?:#x?[\da-f]+|[a-z][a-z\d]*);?/gi, parts2 = [], hits = [];
  let at3 = 0, m;
  while (m = re.exec(raw.v)) {
    const c = decode(m[0]);
    if (c === m[0]) continue;
    parts2.push(slice(raw, at3, m.index));
    at3 = re.lastIndex;
    parts2.push(mk("map", c, { src: slice(raw, m.index, at3), f: decode, back: (n, t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;") }));
    hits.push([m.index, m[0].length, c]);
  }
  parts2.push(slice(raw, at3, raw.v.length));
  const v = parts2.map((p) => p.v).join("");
  return v === shown3 ? note(mk("cat", v, { parts: parts2 }), { src: raw, hits, f: (s) => s.replace(re, decode), undo: [["&", "&amp;"], ["<", "&lt;"]] }) : null;
}
function unpad(f, side, text, padding) {
  const start2 = side === "padStart", out = [], n = Math.min(text.length, 500), cut2 = (k) => start2 ? text.slice(k) : text.slice(0, text.length - k);
  const ok = (x) => attempt4(() => f(x)) === text;
  if (padding && padding <= n && WORD.test(start2 ? text[0] : text[text.length - 1]) && ok(cut2(padding)) && cut2(padding)) out.push(cut2(padding));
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
  const out = new Map(undo2), add2 = (made3, was) => {
    if (made3 && made3 !== was && !out.has(made3)) out.set(made3, was);
  };
  const seen2 = [...new Map(hits.slice(0, 500).map((h) => [h.was + "\0" + h.made, h])).values()].sort((a, b) => (b.was === " ") - (a.was === " ") || a.was.length - b.was.length);
  for (const { was, made: made3 } of seen2) {
    if (coded(was, made3) || !letters(was) && !letters(made3)) {
      add2(made3, was);
      continue;
    }
    const d = diff(was, made3);
    if (d.s === d.e && !WORD.test(d.mid)) add2(d.mid, "");
    const mark2 = made3.slice(0, -1);
    if (/^[A-Z]$/.test(was) && mark2 && !WORD.test(mark2) && made3 === mark2 + was.toLowerCase()) for (let c = 97; c < 123; c++) add2(mark2 + String.fromCharCode(c), String.fromCharCode(c - 32));
  }
  if (f) for (const c of " _-.,;:/\\|'\"&<>()[]{}+*=!?#%@~^$`\n	") add2(attempt4(() => f(c)), c);
  else for (const k of ["amp", "lt", "gt", "quot", "apos"]) add2(`&${k};`, NAMED[k]);
  if (!f) {
    add2("&#39;", "'");
    add2("&#039;", "'");
  }
  return [...out].sort((a, b) => b[0].length - a[0].length);
}
var coded = (was, made3) => was !== made3 && (unhtml(made3) === was || unhtml(was) === made3);
var plain = (was, made3) => coded(was, made3) || letters(was) === letters(made3);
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
    let s = "", at3 = 0;
    spots2.forEach(([i2, made3, was], k) => {
      if (use(k, made3)) {
        s += text.slice(at3, i2) + was;
        at3 = i2 + made3.length;
      }
    });
    return s + text.slice(at3);
  };
  const out = /* @__PURE__ */ new Set([build(() => true), text]);
  for (const kind of new Set(spots2.map((s) => s[1]))) out.add(build((k, made3) => made3 === kind));
  if (spots2.length <= 4) for (let bits4 = 1; bits4 < 1 << spots2.length; bits4++) out.add(build((k) => bits4 >> k & 1));
  return [...out].slice(0, MAX);
}
function respelled(hits, v, text) {
  const made3 = hits[0]?.made, size2 = made3 === void 0 ? NaN : made3.length + (text.length - v.length) / hits.length;
  if (!Number.isInteger(size2) || size2 < 0 || hits.some((h) => h.made !== made3 || coded(h.was, made3))) return false;
  const now2 = text.slice(hits[0].s, hits[0].s + size2);
  let s = "", at3 = 0;
  if (letters(made3) !== letters(now2)) return false;
  for (const h of hits) {
    s += v.slice(at3, h.s) + now2;
    at3 = h.e;
  }
  return s + v.slice(at3) === text;
}
function inputs(w, v, text) {
  if (w.side) return { list: unpad(w.f, w.side, text, 0), first: true };
  let moved = 0;
  const hits = w.hits.map(([i2, len, made3]) => {
    const s2 = i2 + moved;
    moved += made3.length - len;
    return { i: i2, end: i2 + len, was: w.src.v.slice(i2, i2 + len), made: made3, s: s2, e: s2 + made3.length };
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
  const src = w.src.v, a = back(s), b = Math.max(back(e, true), a), mid = text.slice(s, text.length - (v.length - e)), list3 = [];
  const baked = hit.some((h) => letters(h.made) && !coded(h.was, h.made));
  for (const m of mids(mid, { ...w, hits })) {
    if (baked && m === mid) continue;
    const x = src.slice(0, a) + m + src.slice(b);
    if (x !== src && !list3.includes(x) && (!w.f || attempt4(() => w.f(x)) === text) && list3.push(x) === KEEP) break;
  }
  return { list: list3, first: !respelled(hits, v, text) };
}
function around(root3, d) {
  const out = [], stack = [{ n: root3, at: 0, from: 0, to: root3.v.length }];
  while (stack.length) {
    const { n, at: at3, from: from2, to } = stack.pop(), a = Math.max(from2, at3), b = Math.min(to, at3 + n.v.length);
    if (!n.holds || a > d.s || b < d.e) continue;
    if (n.cut) {
      stack.push({ n: n.cut[0], at: at3 - n.cut[1], from: a, to: b });
      continue;
    }
    if (n.whole) out.push({ w: n.whole, v: n.v, at: at3, a, b });
    let x = at3;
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
    for (const { w, v, at: at3, a, b } of around(root3, d).slice(0, 6)) {
      const { list: list3, first } = inputs(w, v, v.slice(0, a - at3) + text.slice(a, text.length - (root3.v.length - b)) + v.slice(b - at3));
      for (const x of nested > 2 ? list3.slice(0, 1) : list3) (first ? before2 : after).push(...goals(w.src, x));
    }
  } finally {
    nested--;
  }
  return [before2, after];
}
function uncut(parts2, whole2, text) {
  const d = diff(whole2, text);
  let at3 = 0;
  for (const [i2, p] of parts2.entries()) {
    const a = at3, mark2 = parts2[i2 + 1];
    at3 += p.v.length;
    if (p.t !== "sub" || p.s !== 0 || p.e >= p.src.v.length || p.src.t !== "lit" || !mark2 || !/^\s*(…|\.{2,})$/.test(mark2.v)) continue;
    const end = at3 + mark2.v.length, now2 = text.slice(a, text.length - (whole2.length - end));
    if (a > d.s || end < d.e || !now2 || now2.endsWith(mark2.v)) continue;
    const more3 = now2.startsWith(p.v) ? now2.slice(p.v.length) : "x";
    if (more3 && WORD.test(more3)) return now2 === p.src.v ? [] : [{ lit: p.src, text: now2 }];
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
  const within5 = (n, f) => f(n) || children3(n).some((c) => within5(c, f)), has2 = (n, t) => some2(n, (x) => (x.type === "Identifier" || member(x)) && text(x) === t), got = (n, set2) => some2(n, (x) => calls2(x, /^get$/) && text(x.callee.object) === text(set2.callee.object));
  const put4 = (n, sort, at3, more3) => {
    if (!found.has(n)) found.set(n, { sort: sort === "step" && once2.has(at3) ? "once" : sort, start: at3.start, end: at3.end, ...more3 });
  };
  const made3 = /* @__PURE__ */ new Map(), kept2 = [];
  within5(ast, (n) => {
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) made3.set(n.id.name, made3.has(n.id.name) ? null : n.init);
    if (n.type === "AssignmentExpression" && n.operator === "=" && n.right.type === "Identifier") kept2.push([n.right.name, (old) => has2(old, text(n.left)), text(n.left)]);
    if (calls2(n, /^set$/) && n.arguments[1]?.type === "Identifier") kept2.push([n.arguments[1].name, (old) => got(old, n), text(n.callee)]);
  });
  const some2 = (n, f) => within5(n, f) || within5(n, (x) => x.type === "Identifier" && made3.get(x.name) && within5(made3.get(x.name), f));
  function owner2(old) {
    for (let i2 = path.length - 1; i2 >= 0; i2--) {
      const p = path[i2], up = path[i2 - 1];
      if (p.type === "AssignmentExpression" && p.operator === "=" && has2(old, text(p.left))) {
        stepped.add(text(p.left));
        return ["step", p];
      }
      if (p.type === "Property" && some2(old, (x) => member(x) && (p.computed ? x.computed && text(x.property) === text(p.key) : !x.computed && x.property.name === p.key.name))) return ["step", p];
      if (calls2(p, /^set$/) && got(old, p)) {
        stepped.add(text(p.callee));
        return ["step", p];
      }
      if (p.type === "VariableDeclarator") {
        const k = kept2.find(([name2, goes]) => name2 === p.id.name && goes(old));
        if (k) {
          stepped.add(k[2]);
          return ["step", p];
        }
      }
      if (!FN.test(p.type)) continue;
      const first = p.params[0], call2 = up && calls2(up, /^reduce(Right)?$/) && up.arguments[0] === p;
      if (call2 && first && some2(old, (x) => x.type === "Identifier" && some2(first, (y) => y.type === "Identifier" && y.name === x.name))) return ["given", up];
      if (i2 === path.length - 2 && p.body === path[i2 + 1] && up?.type === "CallExpression" && up.arguments.includes(p) && !calls2(up, EACH) && first?.type === "Identifier" && old.type === "Identifier" && old.name === first.name) return ["step", up];
      const name = (p.id || (up?.type === "VariableDeclarator" ? up.id : /^(Property|MethodDefinition|PropertyDefinition)$/.test(up?.type) ? up.key : null))?.name;
      if (name && some2(old, (x) => x.type === "Identifier" && x.name === name)) return ["step", path[path.length - 1]];
    }
  }
  const later = [];
  (function walk3(n) {
    const p = path[path.length - 1], v = Math.abs(size(n));
    if (p && v === 1) {
      if (p.type === "AssignmentExpression" && /^[-+]=$/.test(p.operator)) {
        stepped.add(text(p.left));
        put4(n, "step", p);
      } else if (p.type === "BinaryExpression" && (p.operator === "+" || p.operator === "-" && p.right === n)) {
        const o = owner2(p.left === n ? p.right : p.left);
        put4(n, ...o || ["plus", p]);
      } else if (p.type === "ArrowFunctionExpression" && p.body === n) put4(n, "when", p);
      else if (calls2(p, /^reduce(Right)?$/) && p.arguments[1] === n) {
        const o = owner2(p.arguments[0]);
        if (o) put4(n, "step", p);
      } else later.push([n, path.slice()]);
    }
    if (p?.type === "ConditionalExpression" && n !== p.test && v <= 1 && [p.consequent, p.alternate].every((b) => Math.abs(size(b)) <= 1)) put4(n, "when", p.test, { is: size(p.consequent) !== 0 });
    if (n.type === "UpdateExpression") stepped.add(text(n.argument));
    if (v >= 0) return;
    path.push(n);
    children3(n).forEach(walk3);
    path.pop();
  })(ast);
  for (const [n, up] of later) {
    let i2 = up.length - 1;
    while (up[i2].type === "ConditionalExpression") i2--;
    const p = up[i2], marks = i2 < up.length - 1 && some2(p, (x) => /^(step|given)$/.test(found.get(x)?.sort));
    if (marks || p.type === "AssignmentExpression" && p.operator === "=" && member(p.left) && p.left.computed && stepped.has(text(p.left)) || calls2(p, /^set$/) && stepped.has(text(p.callee))) put4(n, "step", p, { first: true });
  }
  return found;
}
function tallied(n, any) {
  if (n.t === "lit") return /^(step|given)$/.test(n.tally?.sort) || !!any && n.tally?.sort === "once";
  if (n.t !== "op" || n.op !== "+" && n.op !== "-") return false;
  return n.by !== void 0 || n.args.some((a) => a.tally && (any || a.tally.sort !== "once") && (a.tally.sort !== "plus" || again(n, a)));
}
function again(n, one2) {
  const stack = n.args.filter((a) => a !== one2).map((a) => [a, true]);
  for (let left2 = 40; stack.length && left2--; ) {
    const [x, sum3] = stack.pop();
    if (x === one2 || sum3 && x.tally) return true;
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
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (f(n)) return true;
    stack.push(...kids5(n));
  }
  return false;
}

// src/touching.js
var WORD2 = /[\p{L}\p{N}_]/u;
var DIGIT = /\d/;
var OPEN = /[\s(:=,;[\p{Sc}]/u;
function takes(parts2, i2, now2) {
  const p = parts2[i2], was = p.v, left2 = parts2[i2 - 1], right = parts2[i2 + 1];
  if (p.num || !now2 || now2 === was) return false;
  if (right) {
    const c = now2[now2.length - 1], own8 = was[was.length - 1], next3 = right.v[0], fresh = c !== own8 || now2.length > was.length && now2.endsWith(was.slice(-1)) && now2.startsWith(was);
    const before2 = now2.length > 1 ? now2[now2.length - 2] : left2 ? left2.v[left2.v.length - 1] : "";
    const number6 = DIGIT.test(next3) || right.num;
    if (number6 && fresh) {
      if (DIGIT.test(c) && (!DIGIT.test(own8) || /(^|\D)0+$/.test(was))) return true;
      if (/[-\u2212.]/.test(c) && DIGIT.test(next3) && (!before2 || OPEN.test(before2))) return true;
    }
    if (number6 && /(^|[\s(:=,;])[-\u2212]\p{Sc}$/u.test(now2) && !/[-\u2212]\p{Sc}$/u.test(was)) return true;
    if (!right.num && fresh && WORD2.test(next3) && WORD2.test(c) && !WORD2.test(own8)) return true;
  }
  if (left2) {
    const c = now2[0], own8 = was[0], last2 = left2.v[left2.v.length - 1], fresh = c !== own8 || now2.length > was.length && now2.endsWith(was);
    if (left2.num || DIGIT.test(last2)) {
      if (DIGIT.test(c) && fresh && !DIGIT.test(own8)) return true;
      if (DIGIT.test(last2) && /^[.,]\d/.test(now2) && !/^[.,]\d/.test(was)) return true;
      if (/(^|\D)\d{1,3}$/.test(left2.v) && /^[\s'_]\d{3}(?!\d)/.test(now2) && !/^[\s'_]\d/.test(was)) return true;
    }
    if (!left2.num && fresh && WORD2.test(last2) && WORD2.test(c) && !WORD2.test(own8)) return true;
  }
  return false;
}
var takesAny = (parts2, g) => !!g.lit && typeof g.text === "string" && !g.key && parts2.some((p, i2) => p.t === "lit" && p.id === g.lit.id && takes(parts2, i2, g.text));

// src/least.js
function like(n, c) {
  if (c >= -(2 ** 31) && c < 2 ** 31) return n | 0;
  const low = c >= 0 ? c % 2 ** 32 : (c % 2 ** 32 + 2 ** 32) % 2 ** 32;
  return c - low + (n >>> 0);
}
var bits = (t, o) => Number.isInteger(t) && Number.isInteger(o) && t >= -(2 ** 31) && t < 2 ** 32;
var LEAST = {
  "&": (t, i2, o, c) => bits(t, o) && !(t & ~o) ? like(c & ~o | t, Math.trunc(c)) : NaN,
  "|": (t, i2, o, c) => o === 0 ? t : bits(t, o) && (t & o) === (o | 0) ? like(t & ~o | c & o, Math.trunc(c)) : NaN,
  "^": (t, i2, o, c) => bits(t, o) ? like(t ^ o, Math.trunc(c)) : NaN,
  "~": (t) => ~t,
  ">>": (t, i2, o, c) => i2 || !bits(t, o) ? NaN : (o & 31) === 0 ? t : like(t << o | c & (1 << o) - 1, Math.trunc(c)),
  ">>>": (t, i2, o, c) => i2 || !bits(t, o) ? NaN : (o & 31) === 0 ? t : like(t << o | c & (1 << o) - 1, Math.trunc(c)),
  "<<": (t, i2, o, c) => {
    if (i2 || !bits(t, o)) return NaN;
    const s = o & 31, top = s ? c & ~(-1 >>> s) : 0;
    return like(t >>> s | (c >= 0 && c < 2 ** (32 - s) ? 0 : top), Math.trunc(c));
  },
  "%": (t, i2, o, c) => {
    if (i2) return NaN;
    const whole2 = Math.trunc(c / o) * o;
    return Math.abs(t) < Math.abs(o) && (!whole2 || !t || t < 0 === whole2 < 0) ? whole2 + t : NaN;
  }
};
var LOSSY = /^(&|\||\^|~|<<|>>>?|%)$/;
var lossy = (order2, dep) => order2.some((n) => n.t === "op" && LOSSY.test(n.op) && !(n.args.length === 2 && n.args[1].v === 0 && n.op !== "%") && dep(n));
function flips(c, ok) {
  if (!Number.isInteger(c) || Math.abs(c) >= 2 ** 31) return null;
  const width = Math.min(31, Math.max(8, 32 - Math.clz32(Math.abs(c)) + 1)), all4 = [];
  for (let i2 = 0; i2 < width; i2++) {
    all4.push(c ^ 1 << i2);
    for (let j = 0; j < i2; j++) all4.push(c ^ 1 << i2 ^ 1 << j);
  }
  return all4.filter((x) => x >= 0 === c >= 0).sort((a, b) => Math.abs(a - c) - Math.abs(b - c)).find(ok) ?? null;
}

// src/solve.js
var kids = (n) => n.t === "op" || n.t === "fn" || n.t === "pick" ? n.args : n.t === "cat" ? n.parts : n.t === "fmt" ? [n.num] : n.t === "parse" ? [n.str] : n.src ? [n.src] : [];
function leaves(root3) {
  const seen2 = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map(), stack = [root3], letters3 = [];
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen2.has(n)) continue;
    seen2.add(n);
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
  spend(seen2.size);
  return [...out.values()];
}
function allLits(root3) {
  const seen2 = /* @__PURE__ */ new Set(), ids2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (n.t === "lit") ids2.add(n.id);
    stack.push(...kids(n));
  }
  spend(seen2.size);
  return ids2;
}
function textSource(n) {
  let p = flat(n);
  if (p.length !== 1) {
    const some2 = p.filter((x) => /\d/.test(x.v));
    if (some2.length && p.every((x) => some2.includes(x) || /^[-+.,\s]*$/.test(x.v))) p = some2;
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
  const dep = /* @__PURE__ */ new Map(), order2 = [], stack = [[root3, 0]];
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
    if (d) order2.push(n);
    stack.pop();
  }
  spend(dep.size);
  const place3 = new Map(order2.map((n, i2) => [n, i2 + 1])), fixed2 = [], val = new Array(order2.length + 1);
  const isLeaf2 = (n) => n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id;
  const where = (n) => isLeaf2(n) ? 0 : place3.get(n) ?? -fixed2.push(n.v);
  const kind = { op: 1, cat: 2, fn: 3, pick: 4, sub: 5 }, steps = [];
  const get = (p) => {
    const v = p < 0 ? fixed2[-p - 1] : val[p];
    if (v === void 0) throw GONE;
    return v;
  };
  const run2 = (x) => {
    if (!steps.length) for (const n of order2) steps.push({ n, k: kind[n.t] || 0, f: n.t !== "op" ? n.f : n.op === "**" ? power : OPS[n.op], from: kids(n).map(where) });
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
    return isLeaf2(root3) ? x : place3.has(root3) ? val[place3.get(root3)] : root3.v;
  };
  const safely = (x) => {
    spend(order2.length);
    try {
      return run2(x);
    } catch {
      return void 0;
    }
  };
  return { run: safely, dep, size: order2.length, lossy: () => lossy(order2, (n) => dep.get(n)), big: [leaf, root3, ...order2].some((n) => typeof n.v === "bigint"), isDep: (n) => dep.get(n) === true, odd: (x) => order2.some((n) => misplaced(n, (a) => a === leaf || a.t === "lit" && leaf.t === "lit" && a.id === leaf.id, x)) };
}
var turn = (c, half, ...ways) => ways.map((x) => x + Math.round((c - x) / (half * Math.PI)) * half * Math.PI).sort((a, b) => Math.abs(a - c) - Math.abs(b - c))[0];
var INV = {
  "+": (t, i2, o) => t - o,
  "-": (t, i2, o) => i2 ? o - t : t + o,
  "*": (t, i2, o) => t / o,
  "/": (t, i2, o) => i2 ? o / t : t * o,
  "**": (t, i2, o, c) => i2 ? Math.log(t) / Math.log(o) : (c < 0 && o % 2 === 0 ? -1 : 1) * (t < 0 && Math.abs(o % 2) === 1 ? -((-t) ** (1 / o)) : t ** (1 / o)),
  ...LEAST,
  // steps that throw something away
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
  const unit3 = Math.max(Math.abs(x0), 1e-3);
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
    const s = unit3 * 0.01 * 1.35 ** k;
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
    const next3 = x - hx * (x - a) / (hx - ha);
    a = x;
    ha = hx;
    x = next3;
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
var written3 = (x) => String(Math.abs(x)).replace(/0+$/, "").length;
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
  const loses = p.lossy(), turned = typeof root3.v === "number" && root3.v < 0 !== aim < 0;
  const guess = () => onward(near2, leaf.v, aim);
  for (const get of [() => algebra(root3, leaf, p, target), ...loses ? [() => flips(leaf.v, ok) ?? NaN] : [], () => search(near2, leaf.v, aim), guess]) {
    const x = get(), far = 2 * Math.abs(x - leaf.v), side = (y2) => turned || !leaf.v || y2 < 0 === leaf.v < 0;
    const plain2 = Number.isInteger(x) && Number.isInteger(leaf.v) && (loses || written3(x) <= written3(leaf.v)) && ok(x);
    const y = !loses ? plain2 ? x : shortest(x, ok) : plain2 && side(x) ? x : shortest(x, (y2) => Math.abs(y2 - leaf.v) <= far && side(y2) && ok(y2));
    if (y === null || get === guess && Number.isInteger(leaf.v) && !Number.isInteger(y)) continue;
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
      const parts2 = flat(n), d = diff(n.v, text), out = [], lost2 = belongsToLost(parts2, d);
      let at3 = 0, between = false;
      for (const [i2, p] of parts2.entries()) {
        const a = at3, b = at3 + p.v.length;
        at3 = b;
        if (a > d.s || b < d.e || lost2 && !p.num) continue;
        if (a === d.s && b === d.e) between = true;
        const now2 = text.slice(a, text.length - (n.v.length - b));
        if (!takes(parts2, i2, now2)) out.push(...textGoals(p, now2, many));
      }
      const one2 = uncut(parts2, n.v, text) || (out.length ? out : joined(parts2, n.v, text, d));
      let got = one2.length ? one2 : regrouped(parts2, n.v, text, d);
      if (many && (!got.length || between)) got = [...many(n, text).filter((g) => !takesAny(parts2, g)), ...got];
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
  const seen2 = new Set(level);
  while (level.length) {
    const next3 = [];
    for (const n of level) {
      if (n === leaf || n.t === "lit" && n.id === leaf.id) return d;
      for (const k of kids(n)) if (!seen2.has(k)) {
        seen2.add(k);
        next3.push(k);
      }
    }
    level = next3;
    d++;
  }
  return d;
}
function joined(parts2, whole2, text, d) {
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
  let at3 = 0, first = -1, last2 = -1;
  const starts = parts2.map((p) => {
    const x = at3;
    at3 += p.v.length;
    return x;
  });
  parts2.forEach((p, i2) => {
    if (starts[i2] + p.v.length > d.s && starts[i2] < Math.max(d.e, d.s + 1)) {
      if (first < 0) first = i2;
      last2 = i2;
    }
  });
  if (first < 0) return [];
  for (const [i2, j] of [[first, last2], [Math.max(first - 1, 0), last2]]) {
    const homes4 = parts2.slice(i2, j + 1).map(home2);
    homes4.forEach((h, k) => {
      const [a, b] = [homes4[k - 1], homes4[k + 1]];
      if (a && b && a.lit === b.lit && h?.lit !== a.lit && a.lit.v.slice(a.e, b.s) === parts2[i2 + k].v) homes4[k] = { lit: a.lit, s: a.e, e: b.s };
    });
    if (homes4.length < 2 || homes4.some((h, k) => !h || h.lit !== homes4[0].lit || k && h.s !== homes4[k - 1].e)) continue;
    const lit = homes4[0].lit, end = homes4[homes4.length - 1].e;
    let now2 = text.slice(starts[i2], text.length - (whole2.length - starts[j] - parts2[j].v.length));
    const n = homes4[0].e - homes4[0].s;
    if (homes4[0].up && homes4[0].up.v !== homes4[0].up.src.v) now2 = homes4[0].up.v === homes4[0].up.v.toUpperCase() ? now2.slice(0, n).toLowerCase() + now2.slice(n) : now2.slice(0, n).toUpperCase() + now2.slice(n);
    return [{ lit, text: lit.v.slice(0, homes4[0].s) + now2 + lit.v.slice(end) }];
  }
  return [];
}
var KNOWN = new Set([Math, Number].flatMap((o) => Object.getOwnPropertyNames(o).map((k) => o[k])).filter((v) => typeof v === "number" && v !== 1));
function unwritten(root3, lost2, letters3) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (n.now || !letters3 && isLetter(n)) return true;
    if (!lost2 && tallied(n)) return true;
    if (n.t === "op" && !(lost2 && n.by !== void 0) && n.args.some((a) => a.t === "k" && !a.given && /^(number|string|boolean|bigint)$/.test(typeof a.v) && !KNOWN.has(a.v))) return true;
    stack.push(...kids(n));
  }
  spend(seen2.size);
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

// src/refit.js
var SPACE = /[ \t\n\f\r]/;
var seen = (text) => text.replace(/[ \t\n\f\r]+/g, " ").replace(/^ | $/g, "");
function refit(was, typed) {
  const now2 = seen(was);
  if (now2 === was || was === typed) return typed;
  typed = seen(typed);
  const lead = /^[ \t\n\f\r]*/.exec(was)[0].length, at3 = [];
  let i2 = lead;
  for (const c of now2) {
    for (let n = 0; n < c.length; n++) at3.push(i2++);
    if (c === " ") while (SPACE.test(was[i2] ?? "")) i2++;
  }
  at3.push(was.length - /[ \t\n\f\r]*$/.exec(was)[0].length);
  let s = 0, e = 0;
  while (s < now2.length && s < typed.length && now2[s] === typed[s]) s++;
  while (e < now2.length - s && e < typed.length - s && now2[now2.length - 1 - e] === typed[typed.length - 1 - e]) e++;
  return was.slice(0, s ? at3[s - 1] + 1 : lead) + (s && now2[s - 1] === " " ? was.slice(at3[s - 1] + 1, at3[s]) : "") + typed.slice(s, typed.length - e) + was.slice(at3[now2.length - e]);
}

// src/edge.js
var shy = /* @__PURE__ */ new WeakSet();
var twins = /* @__PURE__ */ new WeakMap();
var anyShy = false;
var isPrim = (x) => x === null || typeof x !== "object" && typeof x !== "function";
var make = (t, v, props) => assign(new N(t, v), props);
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
var fill = (x, val) => x instanceof N ? val(x) : isPrim(x) ? x : Array.isArray(x) ? assign(Array(x.length), Object.fromEntries(Object.keys(x).map((k) => [k, fill(x[k], val)]))) : assign(Object.create(Object.getPrototypeOf(x)), Object.fromEntries(Object.keys(x).map((k) => [k, fill(x[k], val)])));
function lift(v, ns, run2, own8 = () => true) {
  if (!ns.length) return v;
  const go = (x, path) => {
    if (typeof x === "string" && own8(x) || typeof x === "number") return make("fn", x, { args: ns, f: (...vals) => attempt5(() => path.reduce((o, k) => o[k], run2((n) => vals[ns.indexOf(n)]))) });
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
    const seen2 = /* @__PURE__ */ new Set([a.v]), number6 = typeof a.v === "number";
    const offer = (to) => {
      if (to === void 0 || seen2.has(to) || typeof to !== typeof a.v || number6 && !Number.isFinite(to) || --left2 < 0) return;
      seen2.add(to);
      if (n.f(...n.args.map((b) => b === a ? to : b.v)) === text) out.push([a, to]);
    };
    if (typeof a.v !== "string" && !number6) continue;
    if (n.back) for (const to of [attempt5(() => n.back(text, i2, n.args.map((b) => b.v), v))].flat()) offer(to);
    for (const [enc2, dec2] of number6 ? CODES2.slice(0, 1) : CODES2) attempt5(() => {
      const part = enc2(String(a.v));
      if (part) for (const at3 of spots(v, part)) {
        const end = v.length - at3 - part.length, mid = text.slice(at3, text.length - end);
        if (text.length >= at3 + end && text.slice(0, at3) === v.slice(0, at3) && text.slice(text.length - end) === v.slice(at3 + part.length)) offer(number6 ? mid.trim() ? Number(mid) : void 0 : attempt5(() => dec2(mid)));
      }
      if (number6) return;
      for (const [was, now2] of [[v, text], [v.slice(d.s, d.e), d.mid], [v.slice(Math.max(d.s - 1, 0), d.e + 1), text.slice(Math.max(d.s - 1, 0), d.s + d.mid.length + 1)]]) {
        const w = enc2(was), z = enc2(now2);
        if (w || was === v) for (const at3 of spots(a.v, w)) offer(a.v.slice(0, at3) + z + a.v.slice(at3 + w.length));
      }
    });
    if (number6) {
      const t = human(text);
      offer(t);
      offer(-t);
    }
  }
  return out;
}
function createEdge(c) {
  const { G, def, special, invoke, text, truthy, ours, mine, record, reread, made: madeOf, stored, attr, written: written7, outputs, blind, owner: owner2, html, front: front2 } = c;
  const plain2 = (x) => typeof x === "function" ? x : deep(x);
  const same3 = (a, b) => Object.is(a, b) || typeof a === "object" && a && JSON.stringify(a) === JSON.stringify(b);
  const has2 = (n) => n instanceof N;
  const pure2 = /* @__PURE__ */ new Map(), recipe = (o, names5, arity, back2) => {
    for (const k of names5.split(" ")) if (typeof o?.[k] === "function") pure2.set(o[k], { arity, back: back2 });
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
  const wordy = new Set("encodeURIComponent encodeURI escape decodeURIComponent decodeURI unescape btoa atob".split(" ").map((k) => G[k]).filter(Boolean)), worded = (x) => isPrim(x) || has2(x) ? x : text(x);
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
    if (!a.some(has2)) return r;
    const out = cat(a.map((x) => has2(x) ? letterOf(x) || make("fn", f.call(String, x.v), { args: [x], f: (v) => attempt5(() => f.call(String, v)), back: (t) => t.length === String.fromCodePoint(t.codePointAt(0)).length ? t.codePointAt(0) : void 0 }) : f.call(String, plain2(x))));
    return out.v === r ? out : r;
  });
  def(String, "raw", (self, a, s, f) => {
    const raw = a[0]?.raw;
    if (!Array.isArray(raw)) return call2(f, self, a, s);
    const parts3 = raw.flatMap((x, i2) => i2 && i2 < a.length ? [text(a[i2]), text(x)] : [text(x)]);
    return parts3.some(has2) ? cat(parts3) : parts3.join("");
  });
  const AP3 = Array.prototype;
  def(AP3, "toString", (self, a, s, f) => {
    const j = self?.join;
    return typeof j === "function" ? invoke(j, self, [], s) : Reflect.apply(f, u(self), []);
  });
  const made3 = /* @__PURE__ */ new WeakMap(), kinds = /* @__PURE__ */ new Map();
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
    const s = snap(a.map((y) => made3.has(y) ? text(y) : y)), twin = s && attempt5(() => new C(...fill(s.shape, now2)));
    if (twin) made3.set(x, { root: { C, twin, first: s, steps: [], ns: new Set(s.ns) }, path: [], kind: kinds.get(C) });
    return x;
  }
  function step2(o, name, a, set2) {
    const m = made3.get(o), s = snap(a);
    if (!s || m.root.steps.length >= 100) {
      m.root.dead = true;
      return;
    }
    const e = { path: m.path, name, set: set2, ...s };
    m.root.steps.push(e);
    s.ns.forEach((n) => m.root.ns.add(n));
    if (attempt5(() => (perform(m.root.twin, e, now2), true)) === void 0) m.root.dead = true;
  }
  function ask(o, r, read4) {
    const { root: root3, path } = made3.get(o), upto2 = root3.steps.length;
    if (root3.dead || !root3.ns.size || !same3(attempt5(() => read4(reach(root3.twin, path))), r)) return r;
    return lift(r, [...root3.ns], (val) => {
      const x = new root3.C(...fill(root3.first.shape, val));
      for (const e of root3.steps.slice(0, upto2)) perform(x, e, val);
      return read4(reach(x, path));
    });
  }
  const pairs = (q) => ask(q, [...q], (x) => [...x]);
  if (G.URLSearchParams) {
    const Q = G.URLSearchParams.prototype, listed3 = (pick) => (self, a, s, f) => made3.has(self) ? pairs(self).map(pick)[Symbol.iterator]() : call2(f, self, a, s);
    def(Q, "entries", listed3((e) => e));
    def(Q, "keys", listed3((e) => e[0]));
    def(Q, "values", listed3((e) => e[1]));
    def(Q, "forEach", (self, a, s, f) => {
      let i2 = 0;
      return f.call(self, function(v, k, q) {
        const e = made3.has(self) && pairs(self)[i2++], ok = e && u(e[0]) === k && u(e[1]) === v;
        return invoke(a[0], this, ok ? [e[1], e[0], q] : [v, k, q]);
      }, u(a[1]));
    });
    const from2 = special.get(Object.fromEntries);
    special.set(Object.fromEntries, (self, a, s, f) => made3.has(a[0]) && from2 ? from2(self, [pairs(a[0]).map(([k, v]) => [u(k), v])], s, f, "fromEntries") : from2(self, a, s, f, "fromEntries"));
  }
  const store2 = createBytes(c.tells), sizes = /* @__PURE__ */ new WeakMap(), BYTES = new Map(["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float16Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array"].filter((k) => G[k]).map((k) => [G[k], kindOf(k)]));
  const TA = Object.getPrototypeOf(Uint8Array), TP2 = TA.prototype, typeOf = Object.getOwnPropertyDescriptor(TP2, Symbol.toStringTag).get, kindAt = (o) => kindOf(typeOf.call(o));
  const shadow = { has: (o) => ArrayBuffer.isView(o) && store2.has(o.buffer), delete: (o) => store2.forget(o.buffer) };
  function put4(o, i2, n) {
    if (!has2(n) && !shadow.has(o) || o.length > 1e4 || !(i2 >= 0 && i2 < o.length)) return;
    store2.write(o.buffer, o.byteOffset + i2 * o.BYTES_PER_ELEMENT, kindAt(o), LOW, n);
  }
  const at3 = (o, i2) => shadow.has(o) && i2 >= 0 && i2 < o.length ? store2.read(o.buffer, o.byteOffset + i2 * o.BYTES_PER_ELEMENT, kindAt(o), LOW, o[i2]) : o[i2];
  function measure(x, [first, from2, count2]) {
    const each = x.BYTES_PER_ELEMENT || 1, all4 = isPrim(first) || has2(first) ? null : sizes.get(first)?.byteLength, by = (n, k) => k === 1 ? n : make("fn", n.v * k, { args: [n], f: (v) => v * k }), m = {};
    if (has2(first) && typeof first.v === "number") {
      m.byteLength = by(first, each);
      if (each > 1 || ArrayBuffer.isView(x)) m.length = first;
    } else if ((first instanceof ArrayBuffer || typeof G.SharedArrayBuffer === "function" && first instanceof G.SharedArrayBuffer) && (all4 || has2(from2) || has2(count2))) {
      if (has2(from2)) m.byteOffset = from2;
      if (has2(count2)) {
        m.length = count2;
        m.byteLength = by(count2, each);
      } else if (count2 === void 0) {
        const n = all4 && has2(from2) ? op("-", all4, from2) : all4 || op("-", first.byteLength, from2);
        m.byteLength = n;
        m.length = by(n, 1 / each);
      }
    }
    sizes.set(x, m);
    return x;
  }
  function bytes(C, a) {
    const x = new C(...a.map(plain2)), from2 = a[0];
    if (Array.isArray(from2) && !shy.has(from2)) from2.forEach((n, i2) => put4(x, i2, n));
    else if (shadow.has(from2)) for (let i2 = 0; i2 < x.length; i2++) put4(x, i2, at3(from2, i2));
    return x;
  }
  function* walk3(o) {
    for (let i2 = 0; i2 < o.length; i2++) yield at3(o, i2);
  }
  const seeing = (self, g, seen2) => typeof g !== "function" ? g : function(v, i2, l) {
    const r = invoke(g, this, [at3(self, i2), i2, l]);
    return seen2 ? seen2(r, i2) : r;
  };
  def(TP2, "forEach findIndex findLastIndex some every", (self, a, s, f, k) => f.call(self, seeing(self, a[0], (r) => k === "forEach" ? r : !!u(r)), a[1]));
  def(TP2, "find findLast", (self, a, s, f) => {
    let hit;
    const r = f.call(self, seeing(self, a[0], (r2, i2) => {
      if (u(r2)) hit = at3(self, i2);
      return !!u(r2);
    }), a[1]);
    return u(hit) === r ? hit : r;
  });
  def(TP2, "reduce reduceRight", (self, a, s, f) => {
    let first = a.length < 2 && at3(self, f === TP2.reduce ? 0 : self.length - 1);
    if (typeof a[0] !== "function") return f.apply(self, a);
    const r = f.call(self, (t, v, i2, l) => {
      if (has2(first)) t = first;
      first = null;
      return invoke(a[0], void 0, [t, at3(self, i2), i2, l]);
    }, ...a.slice(1));
    return has2(first) && first.v === r ? first : r;
  });
  def(TP2, "at", (self, a, s, f) => {
    const i2 = Math.trunc(u(a[0])) || 0, r = f.call(self, i2), n = at3(self, i2 < 0 ? self.length + i2 : i2);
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
    got2.forEach((n, i2) => put4(r, i2, n));
    return r;
  });
  def(TP2, "filter", (self, a, s, f) => {
    const got2 = [], r = f.call(self, seeing(self, a[0], (x, i2) => {
      if (u(x)) got2.push(at3(self, i2));
      return !!u(x);
    }), a[1]);
    got2.forEach((n, i2) => put4(r, i2, n));
    return r;
  });
  def(TP2, "slice subarray", (self, a, s, f) => {
    const r = f.apply(self, a.map(u));
    if (shadow.has(self)) {
      const i2 = Math.trunc(u(a[0])) || 0, from2 = i2 < 0 ? Math.max(self.length + i2, 0) : i2;
      for (let j = 0; j < r.length; j++) put4(r, j, at3(self, from2 + j));
    }
    return r;
  });
  def(TP2, "set", (self, a, s, f) => {
    f.apply(self, a.map(plain2));
    const from2 = a[0], off3 = Math.trunc(u(a[1])) || 0;
    if (Array.isArray(from2) && !shy.has(from2) || !isPrim(from2) && shadow.has(from2)) for (let i2 = 0; i2 < from2.length; i2++) put4(self, off3 + i2, Array.isArray(from2) ? from2[i2] : at3(from2, i2));
    else shadow.delete(self);
  });
  def(TP2, "fill", (self, a, s, f) => {
    const r = f.apply(self, a.map(u)), at4 = (x, d) => x === void 0 || !isPrim(u(x)) ? d : (x = Math.trunc(u(x)) || 0) < 0 ? Math.max(self.length + x, 0) : x;
    if (has2(a[0]) || shadow.has(self)) for (let i2 = at4(a[1], 0), e = Math.min(at4(a[2], self.length), self.length); i2 < e; i2++) put4(self, i2, a[0]);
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
    const r = f.call(self), next3 = r.next;
    let i2 = 0;
    if (shadow.has(self)) Object.defineProperty(r, "next", { configurable: true, writable: true, value() {
      const x = next3.call(this), j = i2++;
      if (!x.done) {
        if (k === "values") x.value = at3(self, j);
        else x.value[1] = at3(self, j);
      }
      return x;
    } });
    return r;
  });
  def(TP2, "toLocaleString", (self, a, s, f) => local2(f.apply(self, a.map(plain2)), shadow.has(self) ? [...walk3(self)] : [], a.map(plain2)));
  def(AP3, "toLocaleString", (self, a, s, f) => Array.isArray(self) && !shy.has(self) ? local2(f.apply(plain2(self), a.map(plain2)), self, a.map(plain2)) : f.apply(u(self), a.map(plain2)));
  function local2(r, list3, a) {
    const day = (x) => x instanceof Date && !shy.has(x) && x.toLocaleString === Date.prototype.toLocaleString;
    if (!list3.some((x) => has2(x) || day(x)) || list3.some((x) => !isPrim(x) && !has2(x) && !day(x))) return r;
    const out = cat(list3.flatMap((x, i2) => [i2 ? "," : "", x == null ? "" : day(x) ? invoke(x.toLocaleString, x, a) : !has2(x) ? x.toLocaleString(...a) : typeof x.v === "string" ? x : make("fmt", x.v.toLocaleString(...a), { num: x, f: (y) => y.toLocaleString(...a) })]));
    return out.v === r ? out : r;
  }
  byteMethods({ G, def, plain: plain2, bytes: store2, put: put4, at: at3, invoke, letter: (n) => letterOf(n) || make("fn", String.fromCharCode(n.v), { args: [n], f: (v) => attempt5(() => String.fromCodePoint(v)), back: (t) => t.length === 1 ? t.codePointAt(0) : void 0 }), code: letterCode, op, cat });
  def(TA, "from of", (self, a, s, f, k) => {
    if (!BYTES.has(self)) return Reflect.apply(f, self, a.map(plain2));
    const list3 = k === "of" ? a : isPrim(a[0]) || has2(a[0]) ? null : Array.from(it(a[0]));
    if (!list3) return Reflect.apply(f, self, a.map(plain2));
    return bytes(self, [typeof a[1] === "function" && k === "from" ? list3.map((x, i2) => invoke(a[1], u(a[2]), [x, i2])) : list3]);
  });
  if (typeof G.Buffer?.from === "function") {
    const B = G.Buffer, told2 = /* @__PURE__ */ new WeakMap(), whole2 = (f) => Object.is(f, void 0) || typeof f === "string";
    def(B, "from", (self, a, s, f) => {
      const p = a.map(plain2), r = f.apply(self, p);
      if (has2(a[0]) && typeof p[0] === "string" && whole2(p[1]) && r.length <= 1e5) told2.set(r, { n: a[0], code: p[1], was: r.toString("latin1") });
      return r;
    });
    def(B.prototype, "toString", (self, a, s, f) => {
      const p = a.map(plain2), r = f.apply(self, p), m = told2.get(self);
      if (!m || p.length > 1 || !whole2(p[0]) || f.call(self, "latin1") !== m.was) return r;
      return r === m.n.v ? m.n : make("fn", r, { args: [m.n], f: (t) => attempt5(() => f.call(B.from(t, m.code), p[0])), back: (t) => B.from(t, p[0]).toString(m.code) });
    });
  }
  const formed = /* @__PURE__ */ new WeakMap(), FORMED = /* @__PURE__ */ new Set([RegExp, ...Object.getOwnPropertyNames(Intl).map((k) => Intl[k]).filter((f) => typeof f === "function" && f.prototype)]), sums = createSums(c);
  const parted = new Map(["NumberFormat", "RelativeTimeFormat", "ListFormat"].map((k) => Intl[k]?.prototype).filter((p) => p?.formatToParts).map((p) => [p.formatToParts, p.formatToParts]));
  function said(o, r, read4) {
    const m = formed.get(o);
    if (!m || !same3(attempt5(() => read4(new m.C(...fill(m.shape, now2)))), r)) return r;
    const texts3 = m.ns.map((n) => String(n.v).toLowerCase());
    return lift(r, m.ns, (val) => read4(new m.C(...fill(m.shape, val))), (x) => {
      x = x.toLowerCase();
      return !!x && texts3.some((t) => t && (t.includes(x) || x.includes(t)));
    });
  }
  function parts2(f, me, a, r) {
    const s = snap(a);
    if (!s || !s.ns.length) return r;
    return r.map((p, i2) => ({ ...p, value: make("fn", p.value, { args: s.ns, f: (...vals) => attempt5(() => partOf(f.apply(me, fill(s.shape, (n) => vals[s.ns.indexOf(n)])), i2, r)), back: me instanceof Intl.NumberFormat ? (t) => numberWith(me, r, i2, t) : void 0 }) }));
  }
  const boxes = /* @__PURE__ */ new WeakMap();
  let boxed = false;
  const box2 = (n) => {
    const o = Object(n.v);
    boxes.set(o, n);
    boxed = true;
    return o;
  };
  const unboxed = (o) => boxed && boxes.get(o) || o;
  for (const C of [String, Number, BigInt]) def(C.prototype, "valueOf toString", (self, a, s, f, k) => {
    const n = isPrim(self) ? self : unboxed(self);
    return n instanceof N && typeof n.v === C.name.toLowerCase() && (!a.length || k === "valueOf") ? k === "valueOf" ? n : str(n) : f.apply(u(self), a.map(plain2));
  });
  const labels = /* @__PURE__ */ new Map(), known4 = (x) => typeof x === "symbol" && labels.get(x);
  const labelled = (x, a) => {
    if (has2(a[0]) && labels.size < 1e4) labels.set(x, str(a[0]));
    return x;
  };
  special.set(Symbol, (self, a, s, f) => labelled(f(...a.map(plain2)), a));
  def(Symbol, "for", (self, a, s, f) => {
    const x = f.call(Symbol, plain2(a[0]));
    return known4(x) ? x : labelled(x, a);
  });
  def(Symbol, "keyFor", (self, a, s, f) => {
    const r = f.call(Symbol, u(a[0]));
    return r === void 0 ? r : known4(u(a[0])) || r;
  });
  def(Symbol.prototype, "toString", (self, a, s, f) => {
    const r = f.call(self), n = known4(self);
    return n ? cat(["Symbol(", n, ")"]) : r;
  });
  let fields = null, listed2 = () => null;
  const cutUp = /* @__PURE__ */ new WeakMap(), word = (r, n) => {
    if (n && r) {
      r.segment = slice(n, r.index, r.index + r.segment.length);
      r.input = n;
    }
    return r;
  };
  if (Intl.Segmenter) {
    const P2 = Intl.Segmenter.prototype, list3 = Object.getPrototypeOf(new Intl.Segmenter().segment("")), steps = Object.getPrototypeOf(list3[Symbol.iterator].call(new Intl.Segmenter().segment("")));
    def(P2, "segment", (self, a, s, f) => {
      const n = text(a[0]), r = f.call(self, u(n));
      if (has2(n)) cutUp.set(r, n);
      return r;
    });
    def(list3, "containing", (self, a, s, f) => word(f.apply(self, a.map(plain2)), cutUp.get(self)));
    special.set(list3[Symbol.iterator], (self, a, s, f) => {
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
  function* words4(x) {
    const n = cutUp.get(x);
    for (const r of x) yield word(r, n);
  }
  const kept2 = /* @__PURE__ */ new WeakMap();
  const forgets = (o) => isPrim(o) || typeof o === "function" || o.nodeType !== void 0 || o === G || Array.isArray(o) || isRecord(o) || ArrayBuffer.isView(o) || /^\[object (Map|Set|Weak\w+|Date|RegExp|Promise|Intl\.\w+|Math|JSON|Console|console)\]$/.test(Object.prototype.toString.call(o));
  function keep(o, a, k) {
    if (shy.has(o) || forgets(o)) return;
    const l = kept2.get(o) || [];
    if (l.dead) return;
    const go = (x, d) => {
      if (has2(x)) l.push({ k, n: x });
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
    if (l.length || l.dead) kept2.set(o, l);
  }
  function recall(o, v, k) {
    const l = kept2.get(o);
    if (!l || v === "") return v;
    const hits = l.filter((e) => typeof v === "number" ? k !== void 0 && e.n.v === v : String(e.n.v) === v);
    for (const some2 of [hits.filter((e) => k !== void 0 && e.k === k), hits]) {
      const ns = new Set(some2.map((e) => e.n));
      if (ns.size === 1) {
        const [n] = ns;
        return typeof v === "number" ? n : str(n);
      }
      if (ns.size) return v;
    }
    return v;
  }
  function echo(r, a) {
    const ns = snap(a)?.ns || a.filter(has2), found = [];
    for (const n of ns) {
      const t = String(n.v), i2 = r.indexOf(t);
      if (!t || typeof n.v !== "string" && typeof n.v !== "number" || i2 < 0 || r.indexOf(t, i2 + 1) >= 0) continue;
      if (typeof n.v === "number" ? /[\d.\-]$/.test(r.slice(0, i2)) || /^[.,]?\d/.test(r.slice(i2 + t.length)) : t.length < 2 && r !== t) continue;
      found.push([i2, i2 + t.length, n]);
    }
    found.sort((x, y) => x[0] - y[0]);
    if (!found.length || found.some((x, i2) => i2 && x[0] < found[i2 - 1][1])) return r;
    const parts3 = [];
    let from2 = 0;
    for (const [s, e, n] of found) {
      parts3.push(r.slice(from2, s), n);
      from2 = e;
    }
    return cat([...parts3, r.slice(from2)]);
  }
  function call2(f, self, a) {
    if (wordy.has(f)) a = a.slice(0, 1).map(worded);
    const o = u(self), args = a.map(plain2), r = original(Reflect.apply(f, o, args));
    const traced2 = self instanceof N || args.some((x, i2) => x !== a[i2] && !(x !== x)), m = made3.get(o);
    if (f === G.eval && has2(a[0])) return sums.evaluated(r, a[0]);
    if (f === Function) return sums.keep(r, a);
    if (typeof f === "function" && sums.made(f)) return sums.called(f, r, a);
    if (!isPrim(o) && formed.has(o)) {
      if (parted.has(f)) return parts2(f, o, a, r);
      if ((f.name === "resolvedOptions" || f.name === "toString") && !a.length) return said(o, r, (x) => x[f.name]());
    }
    if (m) {
      const w = m.kind.writes.get(f), k = m.kind.reads.get(f);
      if (w) step2(o, w, a);
      else if (k) return ask(o, r, (x) => x[k](...args));
      return r;
    }
    if (!isPrim(o) && kept2.has(o) && typeof r === "string") {
      const n = recall(o, r);
      if (has2(n)) return n;
    }
    if (!traced2) return r;
    if (bound.has(f) && has2(a[0]) && (typeof a[0].v === "number" || typeof a[0].v === "bigint")) return make("fmt", r, { num: a[0], f: (x) => bound.get(f).format(x) });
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
    if (C === G.FormData && fields) return fields(new C(...a.map(plain2)), a[0]);
    if (kinds.has(C)) return begin2(C, new C(...a.map(plain2)), a);
    if (BYTES.has(C)) return measure(bytes(C, a), a);
    if (C === G.ArrayBuffer || C === G.SharedArrayBuffer || C === G.DataView) {
      const x2 = measure(new C(...a.map(plain2)), a);
      if (C !== G.DataView) keep(x2, a.slice(1));
      return x2;
    }
    if (C === Function) return sums.keep(new C(...a.map(plain2)), a);
    if (C === Object && !has2(a[0])) return Object(a[0]);
    if ((C === String || C === Number || C === Object) && has2(a[0])) {
      const n = C === String ? str(a[0]) : C === Number ? num(a[0]) : a[0];
      return typeof n.v === "bigint" && C === Number ? new C(n.v) : box2(n);
    }
    if (FORMED.has(C)) {
      const x2 = new C(...a.map(plain2)), s = snap(a);
      if (s?.ns.length) formed.set(x2, { C, ...s });
      return x2;
    }
    if (errors.has(C)) a = a.map((y, i2) => i2 ? y : worded(y));
    if (C === G.WeakRef) return new C(...a.map(u));
    if (C === WeakSet) return a[0] == null ? new C() : new C((function* () {
      for (const x2 of c.rt.it(a[0])) yield u(x2);
    })());
    if (C === WeakMap) return a[0] == null ? new C() : new C((function* () {
      for (const e of c.rt.it(a[0])) yield isPrim(e) || has2(e) ? u(e) : [u(e[0]), e[1]];
    })());
    if (C === G.AggregateError) return new C(...[c.rt.it(a[0]), a[1] === void 0 ? void 0 : worded(a[1]), a[2]].slice(0, a.length).map((x2, i2) => i2 === 1 ? u(x2) : x2));
    const x = new C(...a.map((y, i2) => i2 && isRecord(y) && "cause" in y ? y : i2 === 1 && C === G.CustomEvent && isRecord(y) && "detail" in y ? { ...deep(y), detail: y.detail } : plain2(y)));
    if (x?.nodeType) {
      const t = x.nodeType === 3 ? x : x.firstChild;
      if (t?.nodeType === 3 && a.length && has2(a[0]) && t.data === String(a[0].v)) record("new", { kind: "text", el: t }, str(a[0]));
    } else keep(x, a);
    return x;
  }
  const errors = /* @__PURE__ */ new Set([Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError]);
  for (const C of [...errors, G.AggregateError].filter(Boolean)) special.set(C, (self, a) => build(C, a));
  def(G.Iterator, "from", (self, a, s, f) => f.call(self, u(a[0])));
  const YES = /* @__PURE__ */ new Set(["has", "set", "deleteProperty", "defineProperty", "isExtensible", "preventExtensions"]);
  let asked2 = false;
  const lineage = (go) => {
    asked2 = anyShy;
    try {
      return go();
    } finally {
      asked2 = false;
    }
  };
  for (const o of [Object, Reflect]) def(o, "getPrototypeOf", (self, a, s, f) => {
    const x = u(a[0]);
    return lineage(() => f(x));
  });
  function guard(target, handler) {
    return new Proxy({}, { get(_, name) {
      if (name === "getPrototypeOf") {
        if (!asked2) return void 0;
        asked2 = false;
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
    front2(p, target);
    if (typeof target === "function") mine.set(p, true);
    return p;
  }
  function proxy(target, handler) {
    target = u(target);
    handler = u(handler);
    return isPrim(target) || isPrim(handler) ? new Proxy(target, handler) : hide(new Proxy(target, guard(target, handler)), target);
  }
  def(Proxy, "revocable", (self, [target, handler], s, f) => {
    target = u(target);
    handler = u(handler);
    if (isPrim(target) || isPrim(handler)) return f.call(self, target, handler);
    const r = f.call(self, target, guard(target, handler));
    hide(r.proxy, target);
    return r;
  });
  function odd3(o) {
    if (!anyShy || isPrim(o)) return false;
    for (; o; o = Object.getPrototypeOf(o)) if (shy.has(o)) return true;
    return false;
  }
  const inside5 = (n) => (n.localName === "template" && n.content || n).childNodes;
  const order2 = (nodes2) => {
    const out = [], stack = [...nodes2].reverse();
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
  function copied(from2, to, site3) {
    const a = order2([from2]), b = order2([to]);
    if (a.length !== b.length) return to;
    a.forEach((x, i2) => {
      for (const key of [...written7.get(x)?.values() || []]) {
        const o = outputs.get(key) || blind.get(key);
        if (o) record(site3, { kind: o.kind, el: b[i2], ...o.name === void 0 ? {} : { name: o.name } }, o.blind ? o.value : o.node);
      }
      const more3 = stored.get(x);
      if (more3) stored.set(b[i2], new Map(more3));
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
    const n = madeOf(el, slot);
    if (!n) return v;
    return n.v === v ? n : typeof v === "number" && n.t === "fmt" && n.plain && n.num.v === v ? n.num : v;
  }
  if (G.FormData) {
    const F2 = G.FormData.prototype, forms = /* @__PURE__ */ new WeakMap(), own8 = (fd, k, v, nth = 0) => {
      const l = forms.get(fd)?.get(k) || [], n = l[nth];
      return has2(n) && String(n.v) === v ? str(n) : v;
    };
    const all4 = (fd) => {
      const seen2 = /* @__PURE__ */ new Map();
      return [...F2.entries.call(fd)].map(([k, v]) => {
        const i2 = seen2.get(k) || 0;
        seen2.set(k, i2 + 1);
        return [k, own8(fd, k, v, i2)];
      });
    };
    fields = (fd, form2) => {
      const m = /* @__PURE__ */ new Map();
      if (form2?.elements) for (const el of form2.elements) {
        const list3 = fd.getAll(el.name);
        if (!el.name || !list3.length || el.disabled || /^(checkbox|radio)$/.test(el.type) && !el.checked || /^(submit|button|reset|file|image)$/.test(el.type)) continue;
        m.set(el.name, [...m.get(el.name) || [], got(el, "value", el.value)]);
      }
      forms.set(fd, m);
      return fd;
    };
    def(F2, "get", (self, a, s, f) => own8(self, String(u(a[0])), f.call(self, u(a[0]))));
    def(F2, "getAll", (self, a, s, f) => f.call(self, u(a[0])).map((v, i2) => own8(self, String(u(a[0])), v, i2)));
    def(F2, "set append delete", (self, a, s, f, k) => {
      const m = forms.get(self), name = String(u(a[0]));
      f.apply(self, a.map(plain2));
      if (m) k === "append" ? m.set(name, [...m.get(name) || new Array(self.getAll(name).length - 1), a[1]]) : k === "set" ? m.set(name, [a[1]]) : m.delete(name);
    });
    def(F2, "entries", (self) => all4(self)[Symbol.iterator]());
    def(F2, "values", (self) => all4(self).map((e) => e[1])[Symbol.iterator]());
    def(F2, "forEach", (self, a) => {
      for (const [k, v] of all4(self)) invoke(a[0], a[1], [v, k, self]);
    });
    listed2 = (x) => forms.has(x) ? all4(x) : null;
    const from2 = special.get(Object.fromEntries);
    special.set(Object.fromEntries, (self, a, s, f) => forms.has(a[0]) ? from2 ? from2(self, [all4(a[0])], s, f, "fromEntries") : Object.fromEntries(all4(a[0])) : from2(self, a, s, f, "fromEntries"));
  }
  const kebab = (k) => k.replace(/[A-Z]/g, (c2) => "-" + c2.toLowerCase());
  const sets = /* @__PURE__ */ new WeakMap();
  function wordsOf(el, v) {
    const n = v && reread(el, "textContent", el.textContent);
    if (!has2(n)) return v;
    const from2 = n.v.length - n.v.trimStart().length, x = slice(n, from2, n.v.trimEnd().length);
    return x.v === v ? x : seen(x.v) === v ? make("map", v, { d: x.d, src: x, f: seen, back: (n2, t) => refit(x.v, t) }) : v;
  }
  function shows(el, k, v) {
    const name = el.localName;
    if (k === "innerText" || k === "outerText") return wordsOf(el, v);
    if (name === "textarea" && /^(value|defaultValue)$/.test(k)) {
      const t = el.firstChild, n = t && madeOf(t, "text ");
      return has2(n) && n.v === v ? n : v;
    }
    if (name === "select" && k === "value") {
      const o = el.selectedOptions[0];
      return o ? got(o, "value", v) : v;
    }
    if (name === "option" && /^(value|text|label)$/.test(k)) return k === "value" && el.hasAttribute("value") ? v : wordsOf(el, v);
    if (name === "input" && k === "defaultValue") return back(el, "attr value", v);
    if (name === "input" && k === "valueAsNumber" && v === v) {
      const n = back(el, "attr value", el.value);
      return has2(n) && Number(n.v) === v ? num(n) : v;
    }
    if (name === "script" && k === "text") return reread(el, "textContent", v);
    return v;
  }
  function got(o, k, v) {
    const t = typeof v;
    if (t === "function") {
      if (k === "format" && Intl.NumberFormat.prototype.isPrototypeOf(o)) bound.set(v, o);
      return v;
    }
    if (t === "object") {
      if (k === "dataset" && v && o.nodeType === 1) sets.set(v, o);
      const m2 = k === "searchParams" && made3.get(o);
      if (m2 && !made3.has(v)) made3.set(v, { root: m2.root, path: [...m2.path, k], kind: kinds.get(G.URLSearchParams) });
      return v === null ? v : original(v);
    }
    if (k === "description" && typeof o === "symbol") return known4(o) || v;
    if (t !== "string" && t !== "number" && t !== "bigint" || isPrim(o)) return v;
    if (t === "number" && typeof k === "string") {
      const n = sizes.get(o)?.[k];
      if (n && n.v === v) return n;
    }
    if (t === "string" && formed.has(o)) return said(o, v, (x) => x[k]);
    if (shadow.has(o)) {
      const i2 = placeAt(k);
      return i2 < 0 ? v : at3(o, i2);
    }
    if (typeof k !== "string") return v;
    const m = made3.get(o);
    if (m) return t === "string" && m.kind.reads.size ? ask(o, v, (x) => x[k]) : v;
    const el = owner2.get(o);
    if (el) return back(el, "style " + kebab(k), v);
    const set2 = sets.get(o);
    if (set2) return back(set2, "attr data-" + kebab(k), v);
    if (o.nodeType === 1 || o.nodeType === 3) {
      const n = back(o, /^(data|nodeValue|innerText)$/.test(k) ? "text " : "attr " + (/^aria[A-Z]/.test(k) ? "aria-" + k.slice(4).toLowerCase() : k), v);
      return has2(n) || o.nodeType === 3 ? n : shows(o, k, v);
    }
    return recall(o, v, k);
  }
  const bound = /* @__PURE__ */ new WeakMap();
  function put22(o, k, v) {
    if (made3.has(o)) step2(o, k, [v], true);
    else if (ArrayBuffer.isView(o)) {
      const i2 = placeAt(k);
      if (i2 >= 0) put4(o, i2, v);
    } else if (has2(v) && typeof k === "string" && !forgets(o)) keep(o, [v], k);
  }
  const it = (x) => isPrim(x) ? x : boxed && typeof boxes.get(x)?.v === "string" ? boxes.get(x) : made3.has(x) && kinds.get(G.URLSearchParams) === made3.get(x).kind ? pairs(x) : shadow.has(x) ? walk3(x) : cutUp.has(x) ? words4(x) : listed2(x) ?? x;
  const pieces4 = /* @__PURE__ */ new Map();
  function strings(ids2, raws) {
    let s = pieces4.get(ids2[0]);
    if (s) return s;
    const list3 = (cooked, raw) => {
      const l = [...cooked];
      Object.defineProperty(l, "raw", { value: Object.freeze([...raw]) });
      return Object.freeze(l);
    };
    const ns = ids2.map((id3) => {
      const n = c.rt.L(id3);
      return typeof n.v === "string" ? n : void 0;
    });
    s = list3(ns, raws.map((r, i2) => ns[i2]?.v === r ? ns[i2] : r));
    const p = list3(ns.map(u), raws);
    twins.set(s, p);
    twins.set(s.raw, p.raw);
    pieces4.set(ids2[0], s);
    return s;
  }
  return {
    evaluated: sums.evaluated,
    call: call2,
    build,
    box: box2,
    unboxed,
    boxed: () => boxed,
    odd: odd3,
    lineage,
    got,
    it,
    strings,
    added,
    order: order2,
    inside: inside5,
    set: put22,
    rebuilds: (o) => made3.has(o),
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
  const fronts = /* @__PURE__ */ new WeakMap(), at3 = /* @__PURE__ */ new WeakMap(), iters = /* @__PURE__ */ new WeakMap(), tables = [], rings = /* @__PURE__ */ new Map();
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
    if (isBag(o)) {
      if (!usable(k)) return;
      let r2 = at3.get(o);
      if (!r2) at3.set(o, r2 = { own: null, lit: null });
      const old2 = find2(r2, k.v);
      if (old2 === k) return;
      k = bare(k);
      if (old2) {
        if (old2 !== k) join(old2, k);
      } else (r2.own ||= /* @__PURE__ */ new Map()).set(k.v, k);
      return;
    }
    if (!usable(k) || o === null || typeof o !== "object" && typeof o !== "function" || Array.isArray(o) || ArrayBuffer.isView(o)) return;
    k = bare(k);
    if (!isBag(o)) k = str(k);
    let r = at3.get(o);
    if (!r) at3.set(o, r = { own: null, lit: null });
    const old = find2(r, k.v);
    if (old) join(old, k);
    else (r.own ||= /* @__PURE__ */ new Map()).set(k.v, k);
  }
  function see(o, k) {
    if (!usable(k) || typeof k.v === "number" && Array.isArray(o)) return;
    const r = at3.get(o), old = r && find2(r, isBag(o) ? k.v : String(k.v));
    if (old && old !== k && k.met !== old) {
      join(old, bare(k));
      if (k.met !== void 0 || "met" in k) k.met = old;
    }
  }
  function gone(o, k) {
    const v = u(k), r = at3.get(o);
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
    const r = at3.get(o), n = r && find2(r, k);
    return n && Object.is(n.v, k) ? assign(new N("key", k), { src: n, f: id, of: o, kin }) : k;
  }
  const kin = (n) => {
    const r = rings.get(spot2(n));
    return r ? [...r].filter(([s]) => s !== spot2(n)).map(([, m]) => m) : [];
  };
  function copy2(from2, to) {
    const r = at3.get(from2);
    if (r) {
      for (const m of [r.lit, r.own]) if (m) {
        for (const [k, n] of m) if (isBag(to) ? to.has(k) : own3(to, k)) keep(to, n);
      }
    }
  }
  function made3(o, ids2, more3) {
    let t = null;
    if (ids2.length) t = tables[ids2[0]] ||= ids2.reduce((m, i2) => {
      const n = L(i2), old = m.get(n.v);
      if (old) join(old, n);
      else m.set(n.v, n);
      return m;
    }, /* @__PURE__ */ new Map());
    at3.set(o, { own: null, lit: t });
    for (const x of more3) if (x instanceof N) keep(o, x);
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
  const MP = Map.prototype, SP3 = Set.prototype, mapIt = MP.entries, setIt = SP3.values, { set: set2 } = MP, { add: add2 } = SP3;
  function it(x) {
    if (x === null || typeof x !== "object" || Array.isArray(x) || x instanceof N) return x;
    const r = iters.get(x);
    if (r) return at3.has(r.o) ? walk3(x, r) : x;
    if (!at3.has(x)) return x;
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
    if (x instanceof Map && x[Symbol.iterator] === mapIt && MP.set === set2) {
      const m2 = new Map(mapIt.call(x));
      copy2(x, m2);
      return m2;
    }
    const keys = [], m = new Map(pairs(x, keys));
    keys.forEach((k) => keep(m, k));
    return m;
  };
  const newSet = (x) => {
    if (x instanceof Set && x[Symbol.iterator] === setIt && SP3.add === add2) {
      const s2 = new Set(setIt.call(x));
      copy2(x, s2);
      return s2;
    }
    const keys = [], s = new Set(tap(x, (k) => (keys.push(k), u(k))));
    keys.forEach((k) => keep(s, k));
    return s;
  };
  const bare22 = (P2, a) => {
    const keys = [], x = a[0];
    return assign([x == null ? x : P2 === Map ? pairs(x, keys) : tap(x, (k) => (keys.push(k), u(k)))], { names: keys });
  };
  const gave = (o, a) => {
    a.names.forEach((k) => keep(o, k));
    return o;
  };
  function builtins(special, cb) {
    const after = (o, names5, g) => {
      for (const k of names5.split(" ")) {
        const f = o?.[k], old = special.get(f) || ((self, a) => f.apply(self, a.map(u)));
        if (f) special.set(f, (self, a, s) => g(old(self, a, s, f), self, a));
      }
    };
    const list3 = (r, self, [o]) => r.map((k) => name(u(o), k));
    after(Object, "keys getOwnPropertyNames", list3);
    after(Reflect, "ownKeys", list3);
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
    for (const f of [MP.get, MP.has, SP3.has]) special.set(f, (self, a) => {
      const k = a[0];
      if (!(k instanceof N)) return f.call(self, k);
      const r = f.call(self, k.v);
      see(self, k);
      return r;
    });
    special.set(set2, (self, a) => {
      const k = a[0];
      if (!(k instanceof N)) return set2.call(self, k, a[1]);
      set2.call(self, k.v, a[1]);
      keep(self, k);
      return self;
    });
    special.set(add2, (self, a) => {
      const k = a[0];
      if (!(k instanceof N)) return add2.call(self, k);
      add2.call(self, k.v);
      keep(self, k);
      return self;
    });
    for (const P2 of [MP, SP3]) {
      after(P2, "delete", (r, self, a) => (gone(self, a[0]), r));
      after(P2, "clear", (r, self) => (at3.delete(self), r));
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
  const front2 = (proxy, target) => {
    fronts.set(proxy, target);
  };
  return { front: front2, bare: bare22, gave, keep, see, gone, name, made: made3, it, newMap, newSet, builtins };
}
function keysFrom(root3, leaf) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3], out = [];
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen2.has(n)) continue;
    seen2.add(n);
    if (n.t === "key" && spot2(n) && spot2(n) === spot2(leaf)) out.push(n);
    stack.push(...n.args || n.parts || [n.num, n.str, n.src]);
  }
  return out;
}
function together(key, text, first, lits) {
  const all4 = [first];
  for (const m of key.kin(key.src)) {
    const n = m.t === "fmt" ? bare(m.num) : m;
    if (typeof n.v === "number") {
      if (n.t !== "lit" || String(+text) !== text) return null;
      all4.push({ id: n.id, to: +text });
      continue;
    }
    const g = textGoals(n, text).find((g2) => g2.lit);
    if (!g) return null;
    all4.push({ id: g.lit.id, at: g.at, to: g.text });
  }
  if (all4.length > 1 && all4.some((c) => typeof c.to === "number" && /^(loop|seed|formula)$/.test(lits[c.id].role))) return null;
  const by = /* @__PURE__ */ new Map(), out = /* @__PURE__ */ new Map();
  for (const c of all4) {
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
function written4(p, names5, changed2) {
  const out = p.lits.filter((l) => names5.includes(String(l.value)) && !changed2.has(l.id)).map((l) => ({ start: l.start, end: l.end, name: String(l.value) }));
  (function walk3(n) {
    if (n.type === "MemberExpression" && !n.computed && names5.includes(n.property.name)) out.push({ start: n.start, end: n.end, name: n.property.name });
    if (n.type === "ObjectPattern") {
      for (const q of n.properties) if (q.key && !q.computed && names5.includes(String(q.key.name ?? q.key.value))) out.push({ start: q.start, end: q.end, name: String(q.key.name ?? q.key.value) });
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
  const left2 = [], right = [], site3 = (k) => k.split(":")[0];
  for (const [k, v] of before2) if (after.get(k) !== v) left2.push(site3(k) + " " + v.replaceAll(from2, () => to));
  for (const [k, v] of after) if (before2.get(k) !== v) right.push(site3(k) + " " + v);
  return left2.sort().join("\n") === right.sort().join("\n");
}

// src/inline.js
var HANDLER = /\bon[a-z]{3,}\b/;
var names2 = (p) => p.type === "Identifier" ? [p.name] : p.type === "ObjectPattern" ? p.properties.flatMap((q) => names2(q.value || q.argument)) : p.type === "ArrayPattern" ? p.elements.filter(Boolean).flatMap(names2) : p.type === "AssignmentPattern" ? names2(p.left) : p.type === "RestElement" ? names2(p.argument) : [];
function lend(ast, texts3, call2) {
  if (!texts3.some((t) => HANDLER.test(t))) return "";
  const said = new Set(texts3.flatMap((t) => String(t).match(/[\w$]+/g) || [])), out = [];
  for (const s of ast.body) {
    const list3 = s.type === "FunctionDeclaration" ? [s.id.name] : s.type === "ClassDeclaration" ? [s.id.name] : s.type === "VariableDeclaration" ? s.declarations.flatMap((d) => names2(d.id)) : [];
    for (const k of list3) if (said.has(k)) out.push(`${k}:[${s.type === "FunctionDeclaration"},()=>${k}${s.kind === "const" ? "" : `,__v=>{${k}=__v}`}]`);
  }
  return out.length ? `${call2}({${out.join(",")}});` : "";
}
function borrow(G, given3) {
  const back = [];
  for (const [k, [isFunction, get, set2]] of Object.entries(given3)) {
    const was = Object.getOwnPropertyDescriptor(G, k);
    if (was && (!isFunction || !was.configurable)) continue;
    const plain2 = /* @__PURE__ */ new WeakMap(), out = (v) => {
      if (typeof v !== "function" || /^class\b/.test(rawText(v))) return u(v);
      if (!plain2.has(v)) plain2.set(v, standFor(function() {
        "use strict";
        return u(Reflect.apply(v, this, arguments));
      }, v));
      return plain2.get(v);
    };
    let beside3 = null;
    try {
      Object.defineProperty(G, k, { configurable: true, enumerable: false, get: () => beside3 ? beside3.v : out(get()), set: (v) => {
        if (set2) set2(v);
        else beside3 = { v };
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
  const inner2 = (x) => x.localName === "template" && x.content || x;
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
    const to = p === side.body ? root3 : real2.get(p) && inner2(real2.get(p).node);
    if (!to) return;
    let last2 = null;
    for (const c of inner2(p).childNodes) {
      let r = real2.get(c);
      if (!r) {
        real2.set(c, r = { node: copy2(c), data: c.data });
        const next3 = last2?.parentNode === to ? last2.nextSibling : c.nextSibling && real2.get(c.nextSibling)?.node;
        to.insertBefore(r.node, next3?.parentNode === to ? next3 : null);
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
  const w = writer(root3), own8 = { write: (...a) => w.write(a.join("")), writeln: (...a) => w.write(a.join("") + "\n"), open: () => doc, close: () => {
  } };
  own8.write.root = root3;
  for (const k of Object.keys(own8)) Object.defineProperty(doc, k, { configurable: true, writable: true, value: own8[k] });
  return () => {
    for (const k of Object.keys(own8)) delete doc[k];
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
function createEval({ opts, stop, look: look5, count: count2, compile: compile2, call: call2, evaluated }) {
  const { sites, name: T } = opts, known4 = /* @__PURE__ */ new Map(), homes4 = [];
  let temps = opts.temps ?? 0, next3 = null;
  const ours = T && new RegExp(`(?<![\\w$])${T}([a-z]?\\d*)(?![\\w$])`);
  function made3(text, s) {
    if (SUM.test(text)) return text;
    const key = s + "\n" + text;
    let code2 = known4.get(key);
    if (code2 !== void 0) return code2;
    look5();
    if (ours.test(text)) stop(new Error(`Stopped: the text given to eval uses the name ${ours.exec(text)[0]}, which Backwrite needs for itself.`));
    const { strict, parent, spread: spread3, text: at3, ...where } = sites[s];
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
    if (known4.size > 500) known4.clear();
    known4.set(key, code2);
    return code2;
  }
  return {
    ask(f, a, s) {
      count2();
      const text = u(a[0]);
      if (f === EVAL && typeof text === "string" && !(sites[s].spread && !SPREADS)) {
        next3 = { text: a[0], s, code: made3(text, s) };
        return true;
      }
      next3 = () => f === EVAL && typeof text !== "string" ? a[0] : call2(f, a, s);
      return false;
    },
    now: () => next3,
    code: () => next3.code,
    other: () => next3(),
    did(h, r) {
      if (r instanceof N && !opts.carries) return r;
      const v = evaluated(u(r), h.text);
      return v instanceof N ? v : r;
    },
    odd: () => stop(new Error("Stopped: a text given to eval is written in a way that Backwrite cannot read yet."))
  };
}

// src/aside.js
var START = /^(DOMContentLoaded|load|pageshow)$/;
var capturing = (o) => typeof o === "object" && o !== null ? !!o.capture : !!o;
var own4 = (o, k) => Object.getOwnPropertyDescriptor(o, k);
var put = (o, k, d) => {
  const was = own4(o, k);
  try {
    Object.defineProperty(o, k, { configurable: true, ...d });
  } catch {
    return () => {
    };
  }
  return () => {
    if (was) Object.defineProperty(o, k, was);
    else delete o[k];
  };
};
var call = (f, self, e) => typeof f === "function" ? f.call(self, e) : f?.handleEvent?.(e);
function starters(G) {
  const list3 = [];
  return {
    add(target, type, f, o) {
      if (START.test(type) && f && !list3.some((l) => !l.gone && l.target === target && l.type === type && l.f === f && l.capture === capturing(o))) list3.push({ target, type, f, capture: capturing(o), once: !!o?.once, signal: o?.signal });
    },
    remove(target, type, f, o) {
      const l = list3.find((l2) => !l2.gone && l2.target === target && l2.type === type && l2.f === f && l2.capture === capturing(o));
      if (l) l.gone = true;
    },
    /** `leave(target, type, f, capture)` takes away one that wanted to be called once. */
    fire(onload, doc, leave) {
      list3.sort((a, b) => (a.type !== "DOMContentLoaded") - (b.type !== "DOMContentLoaded"));
      const E = G.Event || class {
        constructor(type) {
          this.type = type;
        }
      }, go = (type, f, self) => {
        const e = new E(type);
        for (const [k, v] of [["target", doc], ["currentTarget", self]]) Object.defineProperty(e, k, { configurable: true, value: v });
        call(f, self, e);
      };
      for (let i2 = 0; i2 < list3.length; i2++) {
        const l = list3[i2];
        if (l.gone || l.signal?.aborted) continue;
        if (l.once) leave?.(l.target, l.type, l.f, l.capture);
        go(l.type, l.f, l.target);
      }
      if (typeof onload === "function") go("load", onload, G);
    }
  };
}
function beside(G) {
  const d = G.document.implementation.createHTMLDocument("");
  try {
    Object.defineProperty(d, "defaultView", { configurable: true, value: G });
    for (const k of ["hidden", "visibilityState", "referrer", "webkitHidden", "webkitVisibilityState"]) if (k in G.document) Object.defineProperty(d, k, { configurable: true, get: () => G.document[k] });
    Object.defineProperty(d, "hasFocus", { configurable: true, writable: true, value: standFor({ hasFocus() {
      return G.document.hasFocus();
    } }.hasFocus, G.document.hasFocus) });
  } catch {
  }
  return d;
}
function desk(G, doc) {
  const list3 = [], through2 = /* @__PURE__ */ new Set(), set2 = /* @__PURE__ */ new Map();
  const drop2 = (l) => {
    const i2 = list3.indexOf(l);
    if (i2 >= 0) list3.splice(i2, 1);
  };
  const on = (type) => {
    const f = set2.get("on" + type) ?? null;
    return typeof f === "function" ? [{ type, f, capture: false, on: true }] : [];
  };
  function tell3(l, e) {
    if (!l.on && !list3.includes(l)) return;
    if (l.once) drop2(l);
    const back = [put(e, "currentTarget", { value: G }), ...e.target?.nodeType ? [] : [put(e, "target", { value: G })]];
    try {
      const r = call(l.f, G, e);
      if (l.on && r === false) e.preventDefault();
    } finally {
      back.forEach((f) => f());
    }
  }
  const out = (e) => {
    if (e.bubbles && !e.cancelBubble) for (const l of [...list3.filter((l2) => l2.type === e.type && !l2.capture), ...on(e.type)]) tell3(l, e);
  };
  const inward = (e) => {
    for (const l of list3.filter((l2) => l2.type === e.type && l2.capture)) tell3(l, e);
  };
  const { addEventListener: add2, removeEventListener: remove } = G.EventTarget.prototype;
  const last2 = (type) => {
    if (doc && through2.has(type)) {
      remove.call(doc, type, out);
      add2.call(doc, type, out);
    }
  };
  const listen = (type) => {
    if (doc && !through2.has(type) && !START.test(type)) {
      through2.add(type);
      add2.call(doc, type, inward, true);
      last2(type);
    }
  };
  return {
    last: last2,
    add(type, f, o) {
      const capture = capturing(o);
      if (f === null || f === void 0 || o?.signal?.aborted || list3.some((l2) => l2.type === type && l2.f === f && l2.capture === capture)) return;
      const l = { type, f, capture, once: !!o?.once };
      list3.push(l);
      listen(type);
      o?.signal?.addEventListener("abort", () => drop2(l));
    },
    remove(type, f, o) {
      const l = list3.find((l2) => l2.type === type && l2.f === f && l2.capture === capturing(o));
      if (l) drop2(l);
    },
    /** The browser does the sending, to something nobody else listens to. */
    send(e) {
      const to = new G.EventTarget(), type = e?.type;
      for (const l of [...list3.filter((l2) => l2.type === type && l2.capture), ...list3.filter((l2) => l2.type === type && !l2.capture), ...on(type)]) to.addEventListener(type, (e2) => tell3(l, e2));
      return to.dispatchEvent(e);
    },
    /** `window.onresize = f`, for the handlers that this code names. */
    handlers(source2) {
      const names5 = [...new Set(source2.match(/\bon[a-z]{3,}\b/g) || [])].filter((k) => k !== "onload" && k in G);
      const back = names5.map((k) => put(G, k, { get: () => set2.get(k) ?? null, set: (f) => {
        set2.set(k, typeof f === "function" ? f : null);
        listen(k.slice(2));
      } }));
      return () => back.forEach((f) => f());
    }
  };
}
var taken2 = (G, k) => !!own4(G, k) || !!G.Window && own4(G.Window.prototype, k) !== void 0 || k in G.EventTarget.prototype;
function named(G, doc, source2, root3) {
  const said = source2.match(/\bid\s*[=:,]\s*\\?["'`]?\s*([A-Za-z_$][\w$]*)/g) || [], names5 = new Set(said.map((s) => /([A-Za-z_$][\w$]*)$/.exec(s)[1]));
  for (const el of doc.querySelectorAll("[id]")) names5.add(el.id);
  for (const k of [...names5]) if (!/^[A-Za-z_$][\w$]*$/.test(k) || taken2(G, k)) names5.delete(k);
  const find2 = (k) => doc.getElementById(k) ?? ((el) => el && root3 && !root3.contains(el) ? el : null)(G.document?.getElementById(k));
  const written7 = /* @__PURE__ */ new Set();
  return {
    names: names5,
    /** To stand around the code, for a bare name. */
    scope: new Proxy(/* @__PURE__ */ Object.create(null), {
      has: (t, k) => typeof k === "string" && names5.has(k) && !written7.has(k) && !!find2(k),
      get: (t, k) => typeof k === "string" ? find2(k) : void 0,
      set: (t, k, v) => {
        written7.add(k);
        put(G, k, { value: v, writable: true, enumerable: true });
        return true;
      }
    }),
    /** On the window, while the program starts. */
    lend() {
      const back = [...names5].map((k) => put(G, k, { get: () => find2(k) ?? void 0, set: (v) => {
        written7.add(k);
        Object.defineProperty(G, k, { configurable: true, writable: true, enumerable: true, value: v });
      } }));
      return () => back.forEach((f) => f());
    }
  };
}
var spoken = (doc) => ["document", "addEventListener", "removeEventListener", "dispatchEvent", ...[...doc?.querySelectorAll?.("[id]") || []].map((e) => e.id)];
var ACTS = /\.\s*(click|dispatchEvent|submit|requestSubmit|reset)\s*\(/;
function stage(G, doc, source2, env, page, root3) {
  const mine = desk(G, doc), ready = starters(G), els = named(G, doc, source2, root3), P2 = G.EventTarget.prototype, undo2 = [mine.handlers(source2)];
  env = { ...env };
  const as2 = (o, k, f) => {
    undo2.push(put(o, k, { writable: true, value: standFor(f, P2[k]) }));
    if (o === G && !(k in env)) env[k] = o[k];
  };
  as2(G, "addEventListener", (type, f, o) => {
    type = String(type);
    ready.add(G, type, f, o);
    mine.add(type, f, o);
  });
  as2(G, "removeEventListener", (type, f, o) => {
    type = String(type);
    ready.remove(G, type, f, o);
    mine.remove(type, f, o);
  });
  as2(G, "dispatchEvent", (e) => mine.send(e));
  as2(doc, "addEventListener", (type, f, o) => {
    P2.addEventListener.call(doc, type, f, o);
    type = String(type);
    ready.add(doc, type, f, o);
    mine.last(type);
  });
  as2(doc, "removeEventListener", (type, f, o) => {
    P2.removeEventListener.call(doc, type, f, o);
    ready.remove(doc, String(type), f, o);
  });
  undo2.push(els.lend());
  const H2 = G.HTMLElement?.prototype, inner2 = H2 && own4(H2, "innerText");
  if (inner2?.get && /\.\s*innerText\b/.test(source2)) undo2.push(put(H2, "innerText", { ...inner2, get: standFor(function() {
    return this.ownerDocument === doc && !/^(pre|textarea|select|option)$/.test(this.localName) && !this.querySelector("*") ? seen(this.textContent) : inner2.get.call(this);
  }, inner2.get) }));
  let first = "";
  const types2 = page !== null && ACTS.test(source2) ? [...new Set((page + source2).match(/\bon[a-z]{3,}(?=\s*=)/g) || [])] : [];
  if (types2.length) try {
    const ast = parse3(source2, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: true }), texts3 = [page], keys = Object.keys(env), seen2 = /* @__PURE__ */ new WeakMap();
    (function walk3(n) {
      if (n.type === "Literal" && typeof n.value === "string") texts3.push(n.value);
      if (n.type === "TemplateElement") texts3.push(n.value.raw);
      for (const k in n) for (const c of [n[k]].flat()) if (c && typeof c.type === "string") walk3(c);
    })(ast);
    first = lend(ast, texts3, "__lend");
    if (first) env = { ...env, __lend: (given3) => undo2.push(borrow(G, given3)) };
    const read4 = (e) => {
      for (const el of e.composedPath()) {
        const k = "on" + e.type, text = el.getAttribute?.(k);
        if (text == null || seen2.get(el)?.[k] === text) continue;
        seen2.set(el, { ...seen2.get(el), [k]: text });
        try {
          const f = new G.Function(...keys, "event", `with(document)with(this){${text}
}`);
          el[k] = function(event) {
            return f.call(this, ...keys.map((q) => env[q]), event);
          };
        } catch {
        }
      }
    };
    for (const k of types2) P2.addEventListener.call(doc, k.slice(2), read4, true);
  } catch {
  }
  const strict = first && /^\s*(\/\*[^]*?\*\/\s*|\/\/.*\s*)*(["'])use strict\2/.test(source2);
  return { env, scope: els.names.size ? els.scope : null, first: (strict ? '"use strict";' : "") + first, start: (onload) => ready.fire(onload, doc, (t, type, f, c) => t.removeEventListener(type, f, c)), leave: () => {
    while (undo2.length) undo2.pop()();
  } };
}

// src/runtime.js
var { assign } = Object;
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
  let at3 = 0;
  if (x.t === "fmt" && isBig(x.num.v) && x.v.length > 40) return Array.from(x.v);
  return Array.from(x.v, (c) => slice(x, at3, at3 += c.length));
};
var u = (x) => typeof x === "object" && x instanceof N ? x.v : x;
var most = (list3) => {
  let d = 0;
  for (const x of list3) if (x instanceof N && x.d > d) d = x.d;
  return d;
};
var mk = (t, v, props) => {
  const n = assign(new N(t, v), props);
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
assign(OPS, dateOps(), bigOps());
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
function Fused(op2, v, a, b, c, d) {
  this.v = v;
  this.d = d;
  this.op = op2;
  this.a = a;
  this.b = b;
  this.c = c;
  this.pair = null;
}
Fused.prototype = Object.create(N.prototype, {
  t: { value: "op", writable: true },
  args: { get() {
    if (this.pair === null) {
      const x = u(this.b), y = u(this.c);
      const e = Math.max(this.b instanceof N ? this.b.d : 0, this.c instanceof N ? this.c.d : 0) + 1;
      this.pair = [wrap(this.a), new Step("*", x * y, this.b, this.c, e)];
    }
    return this.pair;
  }, set(l) {
    this.pair = l;
  } }
});
var lost = (v) => {
  const n = new N("k", v);
  n.d = LOST;
  return n;
};
function step(name, v, a, b, counts) {
  count();
  const x = a instanceof N ? a.d : 0, y = b instanceof N ? b.d : 0, d = (x > y ? x : y) + 1;
  if (d === 1 && a?.given === true && (b === NONE || b?.given === true) && !counts) {
    const n = given(v);
    n.lib = a.lib ?? b.lib;
    return n;
  }
  return d > trail.deep ? lost(v) : counts ? new Count(name, v, a, b, d) : new Step(name, v, a, b, d);
}
var op = (name, ...args) => {
  const a = args[0], b = args[1];
  if (args.length === 1) return a instanceof N ? step(name, OPS[name](a.v), a, NONE) : OPS[name](a);
  if (args.length === 2) return a instanceof N || b instanceof N ? step(name, OPS[name](u(a), u(b)), a, b) : OPS[name](a, b);
  return opList(name, args);
};
var all = (name, list3) => {
  if (list3.length < 5e3 || name !== "max" && name !== "min") return OPS[name].apply(null, list3);
  let v = OPS[name]();
  for (let i2 = 0; i2 < list3.length; i2 += 5e3) v = OPS[name](v, OPS[name].apply(null, list3.slice(i2, i2 + 5e3)));
  return v;
};
function opList(name, args) {
  if (args.length === 1 || args.length === 2) return op(name, ...args);
  if (!args.some((a) => a instanceof N)) return all(name, args);
  const n = mk("op", all(name, args.map(u)), { op: name, args: args.map(wrap) });
  count();
  return n.d > trail.deep ? lost(n.v) : n;
}
function Shown(v, num2, f, plain2) {
  this.v = v;
  this.d = num2.d;
  this.num = num2;
  this.f = f;
  this.plain = plain2;
  this.spot = void 0;
  this.met = void 0;
}
function Joined(v, parts2) {
  this.v = v;
  this.d = most(parts2);
  this.parts = parts2;
  this.pieces = void 0;
  this.holds = false;
  this.spot = void 0;
  this.met = void 0;
}
function Cut(v, src, s, e) {
  this.v = v;
  this.d = src.d;
  this.src = src;
  this.s = s;
  this.e = e;
  this.spot = void 0;
  this.met = void 0;
}
for (const [C, t] of [[Shown, "fmt"], [Joined, "cat"], [Cut, "sub"]]) C.prototype = Object.create(N.prototype, { t: { value: t, writable: true } });
var fmt = (num2, f, plain2) => new Shown(f(num2.v), num2, f, !!plain2);
var joined2 = (v, parts2) => new Joined(v, parts2);
var cut = (v, src, s, e) => new Cut(v, src, s, e);
var str = (x) => !(x instanceof N) ? x : typeof x.v === "number" || isBig(x.v) ? fmt(x, String, true) : typeof x.v === "string" ? x : mk(x.t, String(x.v), { o: x.o });
function cat(parts2) {
  const ps = new Array(parts2.length);
  for (let i2 = 0; i2 < ps.length; i2++) {
    const p = parts2[i2];
    ps[i2] = p instanceof N ? str(p) : K(`${p}`);
  }
  return glue(ps);
}
function glue(ps) {
  let v = "", holds = false;
  for (const p of ps) {
    v += p.v;
    if (p.holds) holds = true;
  }
  const n = joined2(v, ps);
  if (holds) n.holds = true;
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
      let at3 = 0;
      n.starts = ps.map((p) => {
        const x = at3;
        at3 += p.v.length;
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
      const p = ps[lo], at3 = n.starts[lo], a = Math.max(s - at3, 0), b = Math.min(e - at3, p.v.length);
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
var originals = /* @__PURE__ */ new WeakMap();
var original = (x) => originals.get(x) ?? x;
var makeArguments = function() {
  return arguments;
};
var isArguments = (x) => x[Symbol.iterator] === Array.prototype.values && Object.prototype.toString.call(x) === "[object Arguments]";
function deep(x, seen2 = /* @__PURE__ */ new Map()) {
  if (x instanceof N) return x.v;
  if (typeof x !== "object" || x === null) return x;
  if (seen2.has(x)) return seen2.get(x);
  if (shy.has(x)) return x;
  if (twins.has(x)) return twins.get(x);
  const arr = Array.isArray(x), proto = Object.getPrototypeOf(x);
  if (x instanceof Map) {
    const m = /* @__PURE__ */ new Map();
    let changed3 = false;
    seen2.set(x, m);
    for (const [k, v] of Map.prototype.entries.call(x)) {
      const w = deep(v, seen2);
      if (w !== v) changed3 = true;
      m.set(k, w);
    }
    if (!changed3) seen2.set(x, x);
    else originals.set(m, x);
    return changed3 ? m : x;
  }
  if (!arr && proto !== Object.prototype && proto !== null) return x;
  const args = !arr && proto !== null && isArguments(x), copy2 = arr ? [] : args ? makeArguments() : Object.create(proto);
  seen2.set(x, copy2);
  let changed2 = false;
  for (const k of Object.keys(x)) {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (d.get) return seen2.set(x, x), x;
    const v = deep(x[k], seen2);
    if (v !== x[k]) changed2 = true;
    if (k === "__proto__") Object.defineProperty(copy2, k, { ...d, value: v });
    else copy2[k] = v;
  }
  if (arr || args) copy2.length = x.length;
  if (!changed2) seen2.set(x, x);
  else originals.set(copy2, x);
  return changed2 ? copy2 : x;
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
  const seen2 = /* @__PURE__ */ new Set([root3]), list3 = [root3];
  let any = false;
  while (list3.length && !any) {
    const x = list3.pop();
    if (looks(x)) each(x, (v) => {
      if (v instanceof N) any = true;
      else if (typeof v === "object" && v !== null && !seen2.has(v)) {
        seen2.add(v);
        list3.push(v);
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
function placeAt(k) {
  if (typeof k === "number") return Number.isInteger(k) && k >= 0 ? k : -1;
  if (typeof k !== "string" && typeof k !== "bigint") return -1;
  const x = Number(k);
  return Number.isInteger(x) && x >= 0 && String(x) === String(k) ? x : -1;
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
  const SRC = opts.text ?? opts.source;
  const written7 = /* @__PURE__ */ new WeakMap(), ready = starters(opts.window || globalThis);
  const phase = { ticks: 0, calls: 0, done: false, late: false, timers: false }, takes3 = /* @__PURE__ */ new WeakSet(), errors = /* @__PURE__ */ new WeakMap();
  const blind = /* @__PURE__ */ new Map(), carries = opts.carries || ((x) => x instanceof N);
  const outputs = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map(), owner2 = /* @__PURE__ */ new WeakMap(), last2 = /* @__PURE__ */ new WeakMap(), cleanup = [];
  const stored = /* @__PURE__ */ new WeakMap();
  const made3 = (el, slot) => {
    const key = written7.get(el)?.get(slot);
    return key === void 0 ? stored.get(el)?.get(slot) : outputs.get(key)?.node;
  };
  const mine = /* @__PURE__ */ new WeakMap(), nodes2 = new Array(lits.length);
  const limit = opts.maxLoops ?? TURNS, most2 = opts.maxCalls ?? Infinity, watched = watch();
  const stop = (e) => {
    phase.stopped ||= e;
    throw e;
  };
  const look5 = () => {
    try {
      watched.look();
    } catch (e) {
      stop(e);
    }
  };
  begin(look5);
  const busy = () => {
    stop(new Error("Stopped: it called its functions more than " + most2.toLocaleString("en-US") + " times."));
  };
  let ticks = 0, seed = 49734321, superArgs = null;
  const today = () => (opts.now ?? 17672256e5) + Math.floor((opts.clock ?? opts.time)?.now() ?? 0);
  function record(site3, info, node) {
    const n = counts.get(site3) || 0;
    counts.set(site3, n + 1);
    const key = site3 + ":" + n;
    if (phase.done) {
      phase.late = true;
      info = { ...info, late: true, used: USED.test(G.event?.isTrusted && G.event.type) };
    }
    if (info.el) {
      let was = written7.get(info.el);
      if (!was) written7.set(info.el, was = /* @__PURE__ */ new Map());
      const slot = info.kind + " " + (info.name || ""), old = was.get(slot);
      if (old !== void 0) {
        outputs.delete(old);
        blind.delete(old);
      }
      was.set(slot, key);
    }
    if (!(node instanceof N) && !info.always) {
      if (info.kind === "text" || typeof node === "number" || typeof node === "string" && /^\s*[-.\d]/.test(node)) blind.set(key, { key, site: site3, ...info, node: K(typeof node === "number" ? node : String(node)), blind: true, get value() {
        return node;
      } });
      return;
    }
    outputs.set(key, { key, site: site3, ...info, node: node instanceof N ? node : null, get value() {
      return u(node);
    } });
  }
  const names5 = createNames(lits, (id3) => rt.L(id3));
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
  const { toString: listText, join: nativeJoin } = Array.prototype;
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
        const r = Array.isArray(o) && f === listText && o.join === AP3.join ? invoke(AP3.join, o, []) : directly(f, o, []);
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
  const def = (o, names6, f) => {
    for (const k of names6.split(" ")) {
      const g = o && o[k];
      if (g) special.set(g, typeof f === "function" ? (self, a, s) => f(self, a, s, g, k) : f);
    }
  };
  const items = (x) => {
    const n = x instanceof N ? x : edge.unboxed(x);
    return !(n instanceof N) ? x : typeof n.v === "string" ? Array.from(n.v.split(""), (_, i2) => slice(n, i2, i2 + 1)) : u(x);
  };
  const raw = (self, a, s, f) => a.length === 1 ? f.call(items(self), cb(a[0])) : f.apply(items(self), a.map(cb));
  const AP3 = Array.prototype;
  const kept2 = (self, a, s, f) => f.apply(u(self), a);
  const int = (x) => Math.trunc(+x) || 0;
  def(AP3, "map forEach reduce reduceRight flatMap", raw);
  def(AP3, "toSorted", (self, a, s, f) => {
    const by = u(a[0]);
    return f.call(items(self), typeof by !== "function" ? by : (x, y) => u(invoke(by, void 0, [x, y])));
  });
  def(AP3, "sort", (self, a, s, f) => {
    if (a[0] === void 0 && Array.isArray(self) && !edge.odd(self) && !Object.isFrozen(self) && traced2(self)) {
      const l = Array.from(self, (x) => ({ x, k: u(x) })).sort((a2, b) => a2.k < b.k ? -1 : a2.k > b.k ? 1 : 0);
      for (let i2 = 0; i2 < l.length; i2++) self[i2] = l[i2].x;
      return self;
    }
    const by = u(a[0]);
    return f.call(u(self), typeof by !== "function" ? by : ours(by) ? (x, y) => u(by(x, y)) : cb(by));
  });
  const traced2 = (l) => {
    let any = false;
    for (let i2 = 0; i2 < l.length; i2++) {
      const x = l[i2];
      if (typeof x === "string") continue;
      if (!(x instanceof N) || typeof x.v !== "string") return false;
      any = true;
    }
    return any;
  };
  def(AP3, "push unshift reverse pop shift", kept2);
  def(AP3, "splice", (self, a, s, f) => f.apply(u(self), a.map((x, i2) => i2 < 2 ? u(x) : x)));
  def(AP3, "fill", (self, a, s, f) => f.call(u(self), a[0], u(a[1]), u(a[2])));
  def(AP3, "copyWithin", (self, a, s, f) => f.apply(u(self), a.map(u)));
  def(AP3, "concat", (self, a, s, f) => f.apply(self instanceof N ? edge.box(self) : self, a));
  def(AP3, "slice flat entries values at toReversed", (self, a, s, f) => f.apply(items(self), a.map(u)));
  def(AP3, "toSpliced", (self, a, s, f) => f.apply(items(self), a.map((x, i2) => i2 < 2 ? u(x) : x)));
  def(AP3, "with", (self, a, s, f) => f.call(items(self), u(a[0]), a[1]));
  {
    const f = AP3.push, old = special.get(f);
    special.set(f, (self, a, s) => a.length === 1 && typeof a[0] !== "function" && Array.isArray(self) ? f.call(self, a[0]) : old(self, a, s, f));
  }
  def(AP3, "filter find findIndex findLast findLastIndex some every", (self, a, s, f) => f.call(items(self), truthy(a[0]), a[1]));
  def(AP3, "includes indexOf lastIndexOf", (self, a, s, f, k) => {
    if (self === null || self === void 0) return f.apply(self, a);
    self = items(self);
    if (Array.isArray(self) && !edge.odd(self) && a.length === 1 && k !== "lastIndexOf") {
      const x = u(a[0]), L = self.length, any = k === "includes";
      if (x === x && x !== void 0) {
        for (let i2 = 0; i2 < L; i2++) {
          const y = self[i2];
          if (y === x || typeof y === "object" && y instanceof N && y.v === x) return any || i2;
        }
        return any ? false : -1;
      }
    }
    const l = new Array(length(self));
    for (let i2 = 0; i2 < l.length; i2++) if (i2 in self) l[i2] = u(self[i2]);
    return f.apply(l, a.map(u));
  });
  const length = (x) => Array.isArray(x) ? x.length : Math.min(Math.max(int(u(x.length)), 0), 2 ** 32 - 1);
  const listOf = (l) => {
    if (!isObj(l)) {
      FP2.apply.call(() => {
      }, null, u(l));
      return [];
    }
    if (Array.isArray(l) && !edge.odd(l)) return l.slice();
    const out = [];
    for (let i2 = 0, n = length(l); i2 < n; i2++) out.push(l[i2]);
    return out;
  };
  const joining = /* @__PURE__ */ new Set();
  def(AP3, "join", (self, a) => {
    self = items(self);
    if (joining.size && joining.has(self)) return "";
    const n = length(self), sep = !a.length || a[0] === void 0 ? "," : typeof a[0] === "string" ? a[0] : text(a[0]);
    const list3 = new Array(n), later = [];
    let any = sep instanceof N && n > 1;
    for (let i2 = 0; i2 < n; i2++) {
      const x = self[i2];
      if (x === null || x === void 0) list3[i2] = "";
      else if (typeof x === "object" || typeof x === "function" || typeof x === "symbol") {
        if (x instanceof N) {
          list3[i2] = str(x);
          any = true;
        } else {
          if (!later.length) joining.add(self);
          later.push(0);
          try {
            if ((list3[i2] = text(x)) instanceof N) any = true;
          } catch (e) {
            joining.delete(self);
            throw e;
          }
        }
      } else list3[i2] = x;
    }
    if (later.length) joining.delete(self);
    if (!any) return nativeJoin.call(list3, sep);
    const parts2 = [], by = sep instanceof N ? str(sep) : K(sep);
    for (let i2 = 0; i2 < n; i2++) {
      if (i2) parts2.push(by);
      parts2.push(list3[i2] instanceof N ? list3[i2] : K(`${list3[i2]}`));
    }
    const r = glue(parts2);
    return parts2[0].t === "sub" ? rejoined(r, list3, u(sep)) : r;
  });
  def(Array, "from of", (self, a, s, f, k) => k === "from" ? f.call(self, a[0] instanceof N && typeof a[0].v !== "string" ? a[0].v : rt.it(a[0]), ...a.slice(1).map(cb)) : kept2(self, a, s, f));
  special.set(Array, (self, a) => rt.new(Array, a));
  def(Array, "isArray", (self, a, s, f) => f(a[0]));
  def(Number, "isInteger isSafeInteger isFinite isNaN", (self, a, s, f) => f(u(a[0])));
  for (const k of ["isNaN", "isFinite"]) special.set(globalThis[k], (self, a, s, f) => {
    const x = a[0];
    return f(typeof x === "number" ? x : u(prim(x, "number")));
  });
  special.set(Object, (self, a) => a[0] instanceof N ? edge.box(a[0]) : Object(a[0]));
  const plainArgs = (self, a, s, f) => f.apply(u(self), a.map((x) => u(x)));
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
    if (typeof a[0] !== "function" || !isObj(a[2])) return f.apply(self, a.map(u));
    return invoke(a[0], a[1], listOf(a[2]), s);
  });
  def(WeakSet.prototype, "add has delete", plainArgs);
  def(WeakMap.prototype, "get has delete", plainArgs);
  const described = (d) => {
    if (!isObj(d)) return u(d);
    const out = {};
    for (const k of ["enumerable", "configurable", "value", "writable", "get", "set"]) if (k in d) out[k] = k === "value" ? d[k] : u(d[k]);
    return out;
  };
  const describedAll = (l) => {
    if (!isObj(l)) return u(l);
    const out = {};
    for (const k of Reflect.ownKeys(l)) if (Object.prototype.propertyIsEnumerable.call(l, k)) Object.defineProperty(out, k, { value: described(l[k]), enumerable: true });
    return out;
  };
  for (const o of [Object, Reflect]) def(o, "defineProperty", (self, a, s, f) => isObj(a[0]) ? f.call(self, a[0], u(a[1]), described(a[2])) : f.apply(self, a.map(u)));
  def(Object, "defineProperties create", (self, a, s, f) => f.apply(self, [u(a[0]), ...a.slice(1, 2).map(describedAll)]));
  keepJson(special, { invoke, text, window: opts.window });
  def(Object, "assign", (self, a, s, f) => {
    if (a[0] == null || a[0] instanceof N) return f.apply(self, a.map(u));
    const t = Object(a[0]);
    for (const o of a.slice(1)) if (o instanceof N ? typeof o.v === "string" : o) {
      for (const k of Object.keys(u(o))) rt.set(t, names5.name(o, k), rt.get(o, k), "assign");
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
  def(WeakMap.prototype, "set", (self, a, s, f) => f.call(self, u(a[0]), a[1]));
  def(Promise.prototype, "then catch finally", raw);
  def(Promise, "resolve reject all allSettled race any", kept2);
  def(Promise, "try", (self, a, s, f) => f.call(self, cb(a[0]), ...a.slice(1)));
  def(Promise, "withResolvers", (self, a, s, f) => {
    const r = f.call(self);
    takes3.add(r.resolve).add(r.reject);
    return r;
  });
  def(Array, "fromAsync", (self, a, s, f) => f.call(self, a[0], ...a.slice(1).map(cb)));
  def(Object.getPrototypeOf(async function* () {
  }).prototype, "next return throw", raw);
  {
    const one2 = (x) => typeof x === "number" ? x : num(prim(x, "number"));
    for (const k of Object.getOwnPropertyNames(Math)) if (OPS[k]) {
      const takes4 = /^(max|min|hypot)$/.test(k) ? Infinity : Math[k].length;
      def(Math, k, (self, a, s, f) => {
        const n = Math.min(a.length, takes4);
        if (n === 1) return typeof a[0] === "number" ? f(a[0]) : op(k, one2(a[0]));
        if (n === 2) return typeof a[0] === "number" && typeof a[1] === "number" ? f(a[0], a[1]) : op(k, one2(a[0]), one2(a[1]));
        return opList(k, a.map(one2));
      });
    }
  }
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
  special.set(Number, (self, a) => a.length ? number6(a[0]) : 0);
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
  const number6 = (x) => {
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
  special.set(FP2.apply, (self, a, s) => {
    if (typeof self !== "function") throw new TypeError(where(s) + " is not a function");
    return invoke(self, a[0], a[1] === null || a[1] === void 0 ? [] : listOf(a[1]), s);
  });
  special.set(FP2.bind, (self, a) => {
    if (typeof self !== "function") return FP2.bind.apply(u(self), a);
    const first = a.slice(1), stand = function(...r) {
      const l = first.length ? [...first, ...r] : r;
      return !new.target ? invoke(self, a[0], l) : new.target !== stand ? Reflect.construct(self, ours(self) ? l : l.map((x) => deep(x)), new.target) : ours(self) ? Reflect.construct(self, l) : rt.new(self, l);
    };
    if (Object.getOwnPropertyDescriptor(self, "name")) Object.defineProperty(stand, "name", { configurable: true, value: self.name });
    else delete stand.name;
    const L = Object.prototype.hasOwnProperty.call(self, "length") ? self.length : 0;
    Object.defineProperty(stand, "length", { configurable: true, value: typeof L === "number" ? Math.max((Number.isFinite(L) ? Math.trunc(L) : L || 0) - first.length, 0) : 0 });
    stand.prototype = self.prototype;
    const b = FP2.bind.call(stand, void 0);
    Object.setPrototypeOf(b, Object.getPrototypeOf(self));
    mine.set(b, true);
    return b;
  });
  const texts3 = /* @__PURE__ */ new WeakMap();
  function code2(f, ask, s) {
    if (texts3.has(f)) return texts3.get(f);
    const v = ask.call(f), at3 = written(f), note2 = opts.carries && ((text2) => mk("origin", text2, { o: { kind: "code", at: at3?.home === opts.home ? at3 : opts.sites?.[s], own: !!at3 } }));
    if (at3?.home !== opts.home || v !== SRC.slice(at3.start, at3.end)) return note2 ? note2(v) : v;
    const inside5 = lits.filter((l) => l.start >= at3.start && l.end <= at3.end && l.role !== "loop" && l.value !== "" && (l.kind === "num" ? l.raw === String(l.value) && typeof l.value === "number" : l.kind === "str" ? l.raw.slice(1, -1) === l.value : l.kind === "tpl" && l.raw === l.value));
    let r = note2 ? note2(v) : v;
    if (inside5.length && inside5.length <= 500) {
      const parts2 = [], put4 = (to) => {
        if (to > from2) parts2.push(note2 ? note2(SRC.slice(from2, to)) : SRC.slice(from2, to));
        from2 = to;
      };
      let from2 = at3.start;
      for (const l of inside5.sort((a, b) => a.start - b.start)) {
        const q = l.kind === "str" ? 1 : 0;
        put4(l.start + q);
        parts2.push(rt.L(l.id));
        from2 = l.end - q;
      }
      put4(at3.end);
      r = cat(parts2);
    }
    texts3.set(f, r);
    return r;
  }
  const G = opts.window || globalThis;
  for (const [k, clear2, extra2 = 1] of [["setTimeout", "clearTimeout", 2], ["setInterval", "clearInterval", 2], ["setImmediate", "clearImmediate"], ["requestAnimationFrame", "cancelAnimationFrame"], ["requestIdleCallback", "cancelIdleCallback"]]) {
    const f = G[k], own8 = opts.clock;
    if (!f) continue;
    special.set(f, (self, a) => {
      phase.timers = true;
      const g = cb(a[0]), go = typeof g !== "function" ? u(g) : function(...x) {
        ticks = 0;
        watched.fresh();
        return g.apply(this, x);
      }, rest2 = [...a.slice(1, extra2).map(u), ...a.slice(extra2)];
      const id3 = own8 ? own8[k](go, ...rest2) : f.call(G, go, ...rest2);
      if (!own8) cleanup.push(() => G[clear2]?.(id3));
      return id3;
    });
    if (own8 && G[clear2]) special.set(G[clear2], (self, a) => own8[clear2](u(a[0])));
  }
  if (opts.clock) {
    cleanup.push(() => opts.clock.stop());
    if (G.performance) special.set(G.performance.now, () => opts.clock.now());
  }
  if (G.queueMicrotask) special.set(G.queueMicrotask, (self, a) => G.queueMicrotask(cb(a[0])));
  if (typeof console !== "undefined") for (const k of ["log", "info", "warn", "error", "debug"]) special.set(console[k], (self, a, s) => rt.callm(console, k, a, s ?? k));
  const noted2 = (x, a) => {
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
    if (!(m instanceof N)) return f.call(u(self));
    const name = self.name === void 0 ? "Error" : text(self.name);
    return u(name) === "" ? m : m.v === "" ? name : cat([name, ": ", m]);
  });
  names5.builtins(special, cb);
  const EP = G.EventTarget?.prototype, begins = (x) => x === G || x?.nodeType === 9, inform = (a) => [String(u(a[0])), u(a[1]), ...a.slice(2).map((x) => deep(x))], heard = /* @__PURE__ */ new Set();
  def(EP, "addEventListener", (self, a, s, f) => {
    self ??= G;
    if (a.length < 2) return f.apply(self, a.map(u));
    const args = inform(a);
    if (begins(self)) ready.add(self, ...args);
    if (opts.aside && self === G) return opts.aside.add(...args);
    f.apply(self, args);
    if (opts.aside && self.nodeType === 9) opts.aside.last(args[0]);
    if (heard.size < 1e4) heard.add([self, args]);
  });
  def(EP, "removeEventListener", (self, a, s, f) => {
    self ??= G;
    if (a.length < 2) return f.apply(self, a.map(u));
    const args = inform(a);
    if (begins(self)) ready.remove(self, ...args);
    return opts.aside && self === G ? opts.aside.remove(...args) : f.apply(self, args);
  });
  def(EP, "dispatchEvent", (self, a, s, f) => {
    self ??= G;
    return opts.aside && self === G ? opts.aside.send(u(a[0])) : f.apply(self, a.map(u));
  });
  if (EP) {
    const { removeEventListener } = EP;
    cleanup.push(() => {
      for (const [o, args] of heard) removeEventListener.apply(o, args);
    });
  }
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
  const edge = createEdge({ tells: !!opts.carries, G, def, special, invoke, text, truthy, ours, mine, record, reread, made: made3, stored, written: written7, outputs, blind, owner: owner2, html, front: names5.front, get rt() {
    return rt;
  } });
  function attr(el, name, node, site3) {
    if (name === "style" && carries(node)) {
      for (const d of styles(node.v)) record(site3, { kind: "style", el, name: d.name }, slice(node, d.s, d.e));
    } else record(site3, { kind: "attr", el, name }, node);
  }
  function invoke(f, self, a, site3) {
    if (typeof f !== "function") throw new TypeError(where(site3) + " is not a function");
    if (ours(f)) return Reflect.apply(f, self, a);
    const s = special.get(f);
    if (s) return s(self, a, site3, f);
    if (takes3.has(f)) return f.apply(self, a);
    if (self instanceof N && typeof self.v === "string" && typeof f.name === "string" && String.prototype[f.name] === f) return primitive(self, f.name, a, site3);
    return edge.call(f, self, a);
  }
  const where = (s) => {
    let x = opts.sites?.[s];
    if (!x) return "That value";
    let out = "", depth2 = 0, src = SRC;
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
  const isPlain = (x) => x === void 0 || x === null || typeof x !== "object" && typeof x !== "function";
  function primitive(o, k, a, site3) {
    const v = u(o), t = typeof v;
    if (t === "string" && !(o instanceof N) && a.length < 3 && isPlain(a[0]) && isPlain(a[1])) {
      const f2 = v[k];
      if (typeof f2 === "function" && !ours(f2)) return a.length === 1 ? f2.call(v, a[0]) : a.length ? f2.call(v, a[0], a[1]) : f2.call(v);
    }
    if (t === "number" || t === "bigint") {
      if (["toFixed", "toString", "toLocaleString", "toPrecision", "toExponential"].includes(k)) {
        const pa = a.map((x) => deep(x));
        return o instanceof N ? fmt(o, (x) => x[k](...pa), k === "toString" && !pa.length) : v[k](...pa);
      }
      if (k === "valueOf") return o;
    }
    if (t === "string") {
      const n = wrap(o), L = v.length, p = a.map(u);
      const idx = (i2, d) => i2 === void 0 ? d : (i2 = int(i2)) < 0 ? Math.max(L + i2, 0) : Math.min(i2, L);
      if (o instanceof N && OWN[k] && isObj(a[0]) && !(a[0] instanceof RegExp)) {
        const f2 = a[0][OWN[k]];
        if (typeof f2 === "function" && ours(f2)) return invoke(f2, a[0], [o, ...a.slice(1)], site3);
      }
      if (o instanceof N) switch (k) {
        case "slice":
          return slice(n, idx(p[0], 0), idx(p[1], L));
        case "substring": {
          const x = Math.min(Math.max(int(p[0]), 0), L), y = p[1] === void 0 ? L : Math.min(Math.max(int(p[1]), 0), L);
          return slice(n, Math.min(x, y), Math.max(x, y));
        }
        case "substr": {
          const x = idx(p[0], 0);
          return slice(n, x, p[1] === void 0 ? L : Math.min(L, x + Math.max(0, int(p[1]))));
        }
        case "charAt": {
          const i2 = int(p[0]);
          return i2 >= 0 && i2 < L ? slice(n, i2, i2 + 1) : "";
        }
        case "at": {
          let i2 = int(p[0]);
          if (i2 < 0) i2 += L;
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
            let at3 = -p[0].length;
            return v.split(...p).map((x) => {
              const i2 = at3 + p[0].length;
              return slice(n, i2, at3 = i2 + x.length);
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
          return cat([o, ...a.map(text)]);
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
          const out = [], hits = [], made4 = [], as2 = a[1] instanceof N ? str(a[1]) : K(String(by)), marks = typeof by === "function" ? null : template(as2.v);
          let at3 = 0;
          v[k](p[0], (...m) => {
            const named2 = typeof m[m.length - 1] === "object" ? m.pop() : null, i2 = m[m.length - 2];
            hits.push([i2, m[0].length, trace(m.slice(0, -2), named2, p[0], v, i2, (s, e) => slice(n, s, e)), named2]);
            return "";
          });
          for (const [i2, len, [, ...groups], named2] of hits) {
            out.push(slice(n, at3, i2));
            at3 = i2 + len;
            const here = slice(n, i2, at3), first = out.length;
            let from2 = 0;
            if (!marks) {
              out.push(text(invoke(by, void 0, [here, ...groups, i2, o, ...named2 ? [named2] : []])));
              made4.push(u(out[out.length - 1]));
              continue;
            }
            for (const { s, e, c, d, name } of marks) {
              let r2, rest2 = "";
              if (c) r2 = c === "$" ? "$" : c === "&" ? here : c === "`" ? slice(n, 0, i2) : slice(n, at3, L);
              else if (d) {
                const g = +d <= groups.length && +d ? +d : +d[0] && +d[0] <= groups.length ? +d[0] : 0;
                if (!g) continue;
                r2 = groups[g - 1] ?? "";
                rest2 = String(g) === d || "0" + g === d ? "" : d.slice(1);
              } else if (named2) r2 = named2[name] ?? "";
              else continue;
              out.push(slice(as2, from2, s), r2, rest2);
              from2 = e;
            }
            out.push(slice(as2, from2, as2.v.length));
            made4.push(out.slice(first).map(u).join(""));
          }
          out.push(slice(n, at3, L));
          if (!(o instanceof N)) return out.some((x) => x instanceof N && x.t !== "k") ? cat(out) : out.map(u).join("");
          const f2 = marks && ((x) => x[k](typeof p[0] === "string" ? p[0] : new RegExp(p[0]), as2.v));
          return note(cat(out), { src: n, f: f2, hits: hits.map(([i2, len], j) => [i2, len, made4[j]]) });
        }
      }
    }
    const f = v[k];
    if (typeof f !== "function") throw new TypeError(where(site3) + " is not a function");
    if (ours(f)) return Reflect.apply(f, !(o instanceof N) ? v : rawText(f).includes(STRICT) ? o : edge.box(o), a);
    const r = f.apply(v, a.map((x, i2) => typeof x === "function" && i2 === 1 && (k === "replace" || k === "replaceAll") ? (...y) => u(invoke(x, void 0, y)) : deep(x)));
    if (o instanceof N && t === "string" && (k === "charCodeAt" || k === "codePointAt")) return letterCode(o, u(a[0]), r) ?? r;
    return t === "string" && edge.word(o, k, a, r) || r;
  }
  const plus = op;
  const more3 = (x, d) => {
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
      if (o === "in") names5.see(y2, a);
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
  const tame = /* @__PURE__ */ new WeakMap(), OP = Object.prototype, acts = opts.acts ?? /cssText|nodeType/.test(SRC);
  let lately = 0;
  const called2 = () => {
    if ((++phase.calls & 1023) === 0) look5();
    return phase.calls > most2;
  };
  const ODD2 = /* @__PURE__ */ new Set(["toString", "valueOf", "format", "formatToParts"]);
  const hot = [], cold = [], ways = [];
  const LOG = /* @__PURE__ */ new Set(["log", "info", "warn", "error", "debug"]);
  const rt = {
    u,
    num: numeric,
    type: (x) => typeof u(x),
    t: (x) => typeof x === "boolean" ? x : !!u(x),
    L: (id3) => nodes2[id3] ||= mk("lit", lits[id3].value, { id: id3, tally: lits[id3].tally }),
    tick() {
      phase.ticks++;
      if (++ticks > limit) stop(new Error("Stopped: a loop ran more than " + limit.toLocaleString("en-US") + " times."));
      if ((ticks & 1023) === 0) look5();
    },
    T: (ids2, xs) => {
      const p = [];
      ids2.forEach((id3, i2) => {
        p.push(rt.L(id3));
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
    /** o is + or -: a + b * c. All three are there before anything is worked out, as the language has it. */
    F(o, a, b, c) {
      const x = typeof a === "number" ? a : typeof a === "object" && a instanceof N ? a.v : void 0, y = typeof b === "number" ? b : typeof b === "object" && b instanceof N ? b.v : void 0, z = typeof c === "number" ? c : typeof c === "object" && c instanceof N ? c.v : void 0;
      if (typeof x !== "number" || typeof y !== "number" || typeof z !== "number") return rt.B(o, a, rt.B("*", b, c));
      const r = typeof b !== "number" || typeof c !== "number", v = o === "+" ? x + y * z : x - y * z;
      if (!r) return typeof a === "number" ? v : step(o, v, a, y * z);
      if (b?.given === true || c?.given === true || a?.given === true) return rt.B(o, a, rt.B("*", b, c));
      count();
      const p = typeof b === "number" ? 0 : b.d, q = typeof c === "number" ? 0 : c.d, e = (p > q ? p : q) + 1, s = typeof a === "number" ? 0 : a.d, d = (s > e ? s : e) + 1;
      return d > trail.deep ? lost(v) : new Fused(o, v, a, b, c, d);
    },
    U(o, a) {
      if (isObj(a)) a = prim(a, "number");
      if (!(a instanceof N)) return o === "-" ? -a : o === "+" ? +a : ~a;
      if (isBig(a.v)) return o === "+" ? +a.v : big(o === "-" ? "neg" : "~", a);
      return o === "+" ? num(a) : op(o === "-" ? "neg" : "~", num(a));
    },
    lend: (given3) => {
      cleanup.push(borrow(G, given3));
    },
    /** Numbers written in a library. They are never changed, so they have no trail, but nothing is missing where they are used. */
    given: (list3) => list3.map((v, i2) => {
      const n = given(v);
      n.lib = i2;
      return n;
    }),
    /** `x || 0` where x is 0 already: it is x that shows, not the spare 0. */
    zero: (x, z) => Object.is(u(x), 0) ? x : z,
    inc: (x, d) => typeof x === "number" ? x + d : more3(numeric(x), d),
    /** The same where it can't happen twice (see once.js): a plain sum with a 1 that is written in the code. */
    once: (x, d) => {
      x = typeof x === "number" ? x : numeric(x);
      return x instanceof N && typeof x.v === "number" ? step("+", x.v + d, x, given(d)) : rt.inc(x, d);
    },
    /** A sum with true, false or null written in it. */
    sure: (o, a, b) => rt.B(o, sum2(b) && plainly(a) ? given(Number(a)) : a, sum2(a) && plainly(b) ? given(Number(b)) : b),
    ref: (o, k) => ({ o, k, v: rt.get(o, k) }),
    upd(o, k, d, prefix, s) {
      const old = numeric(rt.get(o, k)), next3 = rt.inc(old, d);
      rt.set(o, k, next3, s);
      return prefix ? next3 : old;
    },
    opset: (r, o, x, s) => rt.set(r.o, r.k, rt.B(o, r.v, x), s),
    /** Is this a list, where the way to a place in it doesn't matter? See dates.pick for when it does. */
    list: (o) => Array.isArray(o) && !dates.any() && !edge.odd(o),
    get(o, k) {
      if (typeof o === "object" && o !== null) {
        if (typeof k !== "object") {
          if (!edge.odd(o) && simple2(o)) return o[k];
        } else if (k instanceof N && typeof k.v === "number" && Array.isArray(o) && !dates.any() && !edge.odd(o)) return o[k.v];
      }
      const i2 = k;
      if (k instanceof N) {
        if (!(o instanceof N)) names5.see(o, k);
        k = k.v;
      }
      if (o instanceof N) {
        const i3 = typeof o.v === "string" ? placeAt(k) : -1;
        return i3 >= 0 && i3 < o.v.length ? slice(o, i3, i3 + 1) : o.v[k];
      }
      if (edge.odd(o)) return o[k];
      if (typeof o === "object") {
        const n = edge.unboxed(o);
        if (n !== o && placeAt(k) >= 0) return rt.get(n, k);
      }
      if (o === G && opts.aside && typeof k === "string" && /^(document|localStorage|sessionStorage)$/.test(k) && env[k] !== void 0) return env[k];
      const v = i2 instanceof N ? dates.pick(o, i2, o[k]) : o[k];
      if (k === "style" && o.nodeType === 1) owner2.set(v, o);
      if (k === "message" && isObj(o)) {
        const m = message(o, v);
        if (m instanceof N) return m;
      }
      if (typeof v === "string" && (k === "innerHTML" || k === "textContent" || k === "outerHTML") && o.nodeType === 1) {
        const l = last2.get(o);
        if (l && l.k === k && l.now === v) return l.node;
        return reread(o, k, v);
      }
      return edge.got(o, k, v);
    },
    set(o, k, v, site3) {
      const key = k;
      k = u(k);
      if ((typeof key !== "object" || typeof k === "number" && Array.isArray(o)) && !edge.odd(o) && simple2(o)) {
        if (typeof site3 !== "number" || opts.sites?.[site3]?.strict) o[k] = v;
        else loosely(o, k, v);
        return v;
      }
      const put4 = typeof site3 !== "number" || opts.sites?.[site3]?.strict ? (o2, k2, v2) => {
        o2[k2] = v2;
      } : loosely;
      if (o instanceof N) {
        put4(o.v, k, v);
        return v;
      }
      if (edge.odd(o)) {
        put4(o, k, v);
        return v;
      }
      if (!hostSetter(o, k)) {
        put4(o, k, v);
        if (key instanceof N) names5.keep(o, key);
        if (ArrayBuffer.isView(o) || edge.rebuilds(o)) edge.set(o, k, v);
        return v;
      }
      if (k === "outerHTML" && o.nodeType === 1) {
        const s2 = str(v), near2 = o.parentNode && [o.previousSibling, o.nextSibling, o.parentNode], now2 = [];
        o[k] = u(s2);
        if (near2) for (let x = near2[0] ? near2[0].nextSibling : near2[2].firstChild; x && x !== near2[1]; x = x.nextSibling) now2.push(x);
        html(now2, s2, site3);
        return v;
      }
      o[k] = v instanceof N ? v.v : deep(v);
      const s = str(v);
      if (o.nodeType === void 0 && typeof o.cssText === "string") {
        const el = owner2.get(o);
        if (k === "cssText") attr(el, "style", s, site3);
        else record(site3, { kind: "style", el, name: String(k).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) }, s);
      } else if (o.nodeType) {
        if (k === "innerHTML") html(edge.inside(o), s, site3);
        else if (k === "style") attr(o, "style", s, site3);
        else if (k === "textContent" || k === "innerText" || k === "data" || k === "nodeValue") record(site3, { kind: "text", el: o }, s);
        else if (k === "value" && o.localName === "output") record(site3, { kind: "text", el: o }, s);
        else record(site3, { kind: "attr", el: o, name: String(k) }, s);
        if (s instanceof N && (k === "innerHTML" || k === "textContent")) last2.set(o, { k, now: o[k], node: s });
      } else edge.set(o, k, v);
      return v;
    },
    // A function of the program's own is called right here: one step less on the stack, so recursion can go deeper.
    call: (f, a, s) => called2() ? busy() : mine.get(f) === true ? Reflect.apply(f, void 0, a) : invoke(f, void 0, a, s),
    tag: (f, ids2, raws, xs, s) => rt.call(f, [edge.strings(ids2, raws), ...xs], s),
    tagm: (o, k, ids2, raws, xs, s) => rt.callm(o, k, [edge.strings(ids2, raws), ...xs], s),
    built: (x, a) => a.names ? names5.gave(x, a) : x instanceof Date ? dates.built(x, a) : edge.built(noted2(x, a), a),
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
      if (P2 === Map || P2 === Set) return names5.bare(P2, a);
      if (P2 === Date && !a.length) return [today()];
      if (P2 === Array) return a.length === 1 && a[0] instanceof N && typeof a[0].v === "number" ? [a[0].v] : a;
      return P2 === Number || P2 === String || P2 === Boolean || P2?.BYTES_PER_ELEMENT ? a.map((x) => deep(x)) : a;
    },
    callref: (r, a, s) => edge.odd(r.o) ? rt.sup(r.v, r.o, a, s) : rt.callm(r.o, r.k, a, s, r.v),
    /** What `o.k(...)` is going to call. Nothing at all has no such thing, and the language says so. */
    look: (o, k) => u(o)[typeof k === "object" ? u(k) : k],
    on() {
      if (called2()) busy();
    },
    callm(o, k, a, s, given3) {
      if (called2()) busy();
      if (typeof k === "object") k = u(k);
      if (typeof o === "object" && o !== null && !(o instanceof N) && !ODD2.has(k) && !edge.boxed() && (typeof console === "undefined" || o !== console)) {
        const f2 = given3 ?? o[k];
        if (typeof f2 !== "function") throw new TypeError(where(s) + " is not a function");
        if (hot[s] === f2) return Reflect.apply(f2, o, a);
        if (mine.get(f2) === true) {
          if (typeof s === "number") hot[s] = f2;
          return Reflect.apply(f2, o, a);
        }
        if (typeof s === "number") {
          if (cold[s] === f2) return ways[s](o, a, s, f2);
          const w = special.get(f2);
          if (w) {
            cold[s] = f2;
            ways[s] = w;
            return w(o, a, s, f2);
          }
        }
        return invoke(f2, o, a, s);
      }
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
      const f = given3 ?? v[k];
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
        return x instanceof Error ? noted2(x, superArgs ? [...superArgs, ...a] : a) : x;
      }
      if (C === Array) return a.length === 1 ? new Array(typeof u(a[0]) === "number" ? u(a[0]) : a[0]) : Array.of(...a);
      if (C === Map) return names5.newMap(rt.it(a[0]));
      if (C === Set) return names5.newSet(rt.it(a[0]));
      if (C === Promise && typeof a[0] === "function") {
        const f = a[0];
        return new Promise((yes, no) => {
          takes3.add(yes).add(no);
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
      return noted2(edge.build(C, a), a);
    },
    /** What is passed to a parent constructor, seen so that an error of your own kind keeps its message. */
    sa: (a) => superArgs = a,
    it: (x) => {
      if (edge.odd(x)) return x;
      const y = names5.it(x);
      return y === x ? edge.it(x) : y;
    },
    O: names5.made,
    nm: names5.name,
    gone: names5.gone,
    /** A template inside an eval: `tmpl` hands over its fixed pieces. */
    tmpl: (list3) => list3,
    X: (l, xs) => {
      const p = [];
      l.forEach((s, i2) => {
        p.push(s);
        if (i2 < xs.length) p.push(text(xs[i2]));
      });
      return p.some((x) => x instanceof N) ? cat(p) : p.join("");
    }
  };
  assign(rt, { as: opts.name, ...createEval({ opts, stop, look: look5, count: () => {
    if (called2()) busy();
  }, compile: compileInner, call: (f, a, s) => rt.call(f, a, s), evaluated: edge.evaluated }) });
  function reread(el, k, v) {
    if (!v || !el.ownerDocument) return v;
    const node = made3;
    const textOf = (x2) => node(x2, "text ") || (x2.parentNode.childNodes.length === 1 ? node(x2.parentNode, "text ") : null);
    const list3 = edge.order(k === "outerHTML" ? [el] : el.childNodes).filter((x2) => x2.nodeType === 3 || x2.nodeType === 1 && k !== "textContent")[Symbol.iterator](), walker = { nextNode: () => list3.next().value }, parts2 = [];
    let x, at3 = 0, i2 = 0, any = false;
    const put4 = (s, e, n) => {
      if (n && n.v === v.slice(s, e)) {
        parts2.push(v.slice(at3, s), n);
        at3 = e;
        any = true;
      }
    };
    if (k === "textContent") {
      let p = 0;
      while (x = walker.nextNode()) {
        put4(p, p + x.data.length, textOf(x));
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
        if (text2) put4(t.s, t.e, textOf(x));
        else for (const a of t.attrs) put4(a.s, a.e, node(x, "attr " + a.name));
      }
    }
    return any ? cat([...parts2, v.slice(at3)]) : v;
  }
  function start2(onload) {
    wrote();
    ready.fire(onload, opts.aside ? doc : G.document, (o, ...x) => opts.aside && o === G ? opts.aside.remove(...x) : o.removeEventListener(...x));
  }
  const told2 = [];
  let pen = null;
  function paper(holder, doc2, root3) {
    const early = (self, f, a, go) => phase.done || self !== doc2 ? f.apply(self, a.map((x) => u(text(x)))) : go();
    def(holder, "write writeln", (self, a, s, f, k) => early(self, f, a, () => {
      const t = cat([...a.map(text), k === "writeln" ? "\n" : ""]);
      pen ||= writer(root3);
      told2.push([t, s]);
      pen.write(t.v);
    }));
    def(holder, "open close", (self, a, s, f, k) => a.length > 2 ? f.apply(self, a.map(u)) : early(self, f, a, () => k === "open" ? self : void 0));
  }
  if (G.Document && G.document?.body) paper(G.Document.prototype, G.document, opts.root || G.document.body);
  function wrote() {
    if (!told2.length) return;
    const ends = [];
    let at3 = 0;
    for (const [t, s] of told2) ends.push([at3 += t.v.length, s]);
    html(pen.nodes(), cat(told2.map(([t]) => t)), (i2) => (ends.find(([e]) => i2 < e) || ends[ends.length - 1])[1], pen.made);
    told2.length = 0;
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
  function html(roots, s, site3, real2 = (x) => x) {
    if (!carries(s)) return;
    const toks = tokenize(s.v);
    let at3 = 0;
    for (const x of edge.order(roots)) {
      if (x.nodeType !== 1 && x.nodeType !== 3) continue;
      const text2 = x.nodeType === 3;
      if (text2 && !x.data.trim()) continue;
      let i2 = at3, said = null;
      const says2 = (t) => {
        const raw2 = s.v.slice(t.s, t.e);
        return raw2 === x.data ? said = slice(s, t.s, t.e) : raw2.length > x.data.length && raw2.includes("&") && (said = shownText(slice(s, t.s, t.e), x.data, decode));
      };
      while (i2 < toks.length && !(text2 ? toks[i2].text && says2(toks[i2]) : toks[i2].tag === x.localName.toLowerCase())) i2++;
      if (i2 === toks.length) continue;
      at3 = i2 + 1;
      const el = real2(x), from2 = typeof site3 === "function" ? site3(text2 ? toks[i2].s : toks[i2].at) : site3;
      if (!el || el !== x && written7.has(el)) continue;
      if (text2) record(from2, { kind: "text", el }, said);
      else for (const a of toks[i2].attrs) attr(el, a.name, slice(s, a.s, a.e), from2);
    }
  }
  let doc = null, env = {};
  function printed(spots2, first) {
    spots2.forEach(({ el, kind, name, hidden: hidden3, parts: parts2 }, i2) => {
      const n = parts2.length === 1 ? rt.L(first + parts2[0]) : cat(parts2.map((p) => typeof p === "number" ? rt.L(first + p) : p)), slot = kind + " " + (name || ""), site3 = "page" + i2;
      if (hidden3 || kind === "attr" && name === "style") {
        let m = stored.get(el);
        if (!m) stored.set(el, m = /* @__PURE__ */ new Map());
        m.set(slot, n);
      }
      if (hidden3) return;
      if (name === "style") return attr(el, name, n, site3);
      record(site3, { kind, el, ...name && { name } }, n);
      const o = outputs.get(site3 + ":0");
      if (!o) return;
      o.html = true;
      Object.defineProperty(o, "value", { configurable: true, get: () => el.isConnected === false && kind === "text" ? void 0 : kind === "text" ? el.nodeType === 3 ? el.data : el.textContent : el.getAttribute(name) ?? void 0 });
    });
  }
  return { rt, printed, start: start2, aside: opts.aside, page: (d, e) => {
    doc = d;
    env = e ?? env;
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
  let at3 = 0, m;
  const text = (s, e) => {
    if (h.slice(s, e).trim()) out.push({ text: true, s, e });
  };
  while (m = tag.exec(h)) {
    text(at3, m.index);
    at3 = tag.lastIndex;
    if (!m[1]) continue;
    const attrs = [], base = m.index + 1 + m[1].length, re = /([^\s=\/"'>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
    let a;
    while (a = re.exec(m[2])) {
      const v = a[2] ?? a[3] ?? a[4], q = a[4] === void 0 ? 1 : 0, e = base + re.lastIndex - q;
      attrs.push({ name: a[1].toLowerCase() === "viewbox" ? "viewBox" : a[1], s: e - v.length, e });
    }
    out.push({ tag: m[1].toLowerCase(), at: m.index, attrs });
  }
  text(at3, h.length);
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
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (n === leaf || n.t === "lit" && n.id === leaf.id) return false;
    if (seen2.has(n)) continue;
    seen2.add(n);
    stack.push(...n.t === "op" && (n.op === "max" || n.op === "min") ? n.args.filter((a) => a.v === n.v) : kids(n));
  }
  return true;
}
function belongsToLost(parts2, d) {
  if (d.s !== d.e || !d.mid) return false;
  const word = /[\p{L}\p{N}_]/u;
  let at3 = 0;
  for (const p of parts2) {
    const a = at3, b = at3 += p.v.length;
    if (p.t !== "k" && !(p.num?.d >= LOST)) continue;
    if (b === d.s && word.test(p.v[p.v.length - 1]) && word.test(d.mid[0]) || a === d.s && word.test(p.v[0]) && word.test(d.mid[d.mid.length - 1])) return true;
  }
  return false;
}
var FN2 = /^(Arrow)?Function/;
var keyOf = (n) => n.type === "Identifier" || n.type === "PrivateIdentifier" ? n.name : n.type === "MemberExpression" ? keyOf(n.computed ? n.object : n.property) : void 0;
function scanStarts(ast, src, children3) {
  const grown = /* @__PURE__ */ new Set(), tested = /* @__PURE__ */ new Set(), text = (n) => src.slice(n.start, n.end);
  const names5 = (n) => {
    if (n.type === "Identifier") tested.add(n.name);
    children3(n).forEach(names5);
  };
  (function scan(n) {
    if (n.type === "UpdateExpression") grown.add(keyOf(n.argument));
    else if (n.type === "AssignmentExpression") {
      if (n.operator === "=" ? n.left.type === "Identifier" || n.left.type === "MemberExpression" && text(n.right).includes(text(n.left)) : !/^(&&|\|\||\?\?)=$/.test(n.operator)) grown.add(keyOf(n.left));
    } else if (n.type === "Property" && !n.computed && !n.shorthand && /^(Binary|Call)Expression$/.test(n.value.type) && text(n.value).includes("." + n.key.name)) grown.add(n.key.name);
    else if (/^(For|While|DoWhile)Statement$/.test(n.type) && n.test) names5(n.test);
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

// src/starts.js
var FN3 = /Function(Declaration|Expression)$/;
var LOOP = /^(For|ForOf|ForIn|While|DoWhile)Statement$/;
var EACH2 = /^(forEach|map|flatMap|filter|some|every|find\w*|reduce(Right)?|from|sort)$/;
var member2 = (n) => n?.type === "MemberExpression";
var number2 = (n) => n.type === "Literal" && /^(number|bigint)$/.test(typeof n.value);
var one = (n) => number2(n) && Number(n.value) === 1;
var zero = (n) => number2(n) && Number(n.value) === 0;
var nameOf = (n) => n?.type === "Identifier" ? n.name : n?.type === "PrivateIdentifier" ? "#" + n.name : n?.type === "Literal" ? String(n.value) : member2(n) ? nameOf(n.computed ? n.object : n.property) : void 0;
var method = (n) => n.type === "CallExpression" && member2(n.callee) && !n.callee.computed ? n.callee.property.name : void 0;
var turns = (path) => path.filter((q, i2) => LOOP.test(q.type) || FN3.test(q.type) && EACH2.test(method(path[i2 - 1] || q)) && path[i2 - 1].arguments.includes(q));
function scanCounts(ast, children3) {
  const steps = [], calls3 = /* @__PURE__ */ new Map(), made3 = /* @__PURE__ */ new Map(), path = [], has2 = (n, f) => f(n) || children3(n).some((c) => has2(c, f));
  const same3 = (a, b) => a.type === b.type && (a.type === "ThisExpression" || (member2(a) ? a.computed === b.computed && same3(a.object, b.object) && same3(a.property, b.property) : a.type === "Literal" ? a.value === b.value : a.name !== void 0 && a.name === b.name));
  const kind = (right, old) => right.type === "BinaryExpression" && /^[-+]$/.test(right.operator) && has2(right.left, old) ? one(right.right) ? "count" : "sum" : right.type === "BinaryExpression" && right.operator === "+" && has2(right.right, old) ? one(right.left) ? "count" : "sum" : right.type === "BinaryExpression" && right.operator === "*" && (has2(right.left, old) && !number2(right.right) || has2(right.right, old) && !number2(right.left)) ? "product" : null;
  (function scan(n) {
    let at3 = null, how = null, whenever = false;
    if (n.type === "UpdateExpression") {
      at3 = n.argument;
      how = "count";
    } else if (n.type === "AssignmentExpression" && (n.left.type === "Identifier" || member2(n.left))) {
      at3 = n.left;
      const r = n.right;
      if (/^[-+]=$/.test(n.operator)) how = one(r) ? "count" : "sum";
      else if (n.operator === "*=") how = number2(r) ? null : "product";
      else if (n.operator === "=") how = kind(r, (x) => same3(x, at3)) || (member2(r) && !r.computed && /^(length|size)$/.test(r.property.name) || /^reduce(Right)?$/.test(method(r)) ? (whenever = true, "count") : null);
    } else if (method(n) === "set" && n.arguments.length === 2) {
      how = kind(n.arguments[1], (x) => method(x) === "get" && same3(x.callee.object, n.callee.object));
      at3 = { type: "MemberExpression", computed: true, object: n.callee.object, property: n.arguments[0] };
    }
    if (how) steps.push({ how, whenever, base: nameOf(member2(at3) ? at3.object : at3), key: member2(at3) ? at3.computed && at3.property.type !== "Literal" ? null : nameOf(at3.property) : void 0, turns: turns(path), fn: path.findLastIndex((q) => FN3.test(q.type)) >= 0 ? path.findLast((q) => FN3.test(q.type)) : null, home: path.slice() });
    if (n.type === "CallExpression") {
      const name = nameOf(n.callee), all4 = turns(path);
      if (name && all4.length) calls3.set(name, [...calls3.get(name) || [], ...all4]);
    }
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) made3.set(n.id.name, n.init);
    path.push(n);
    children3(n).forEach(scan);
    path.pop();
  })(ast);
  for (const s of steps) if (s.fn) {
    const up = s.home[s.home.indexOf(s.fn) - 1], name = nameOf(s.fn.id || (/^(MethodDefinition|Property|PropertyDefinition)$/.test(up?.type) ? up.key : up?.type === "VariableDeclarator" ? up.id : null));
    if (name) s.turns = [...s.turns, ...calls3.get(name) || []];
  }
  const inside5 = (a, b) => a.start >= b.start && a.end <= b.end;
  const alike4 = (n) => children3(n).every((c) => number2(c) ? zero(c) : c.type === "UnaryExpression" ? false : /^(Object|Array)Expression$/.test(n.type) && FN3.test(c.type) || alike4(c));
  return (node, path2) => {
    const v = Number(node.value);
    if (v !== 0 && v !== 1 || !number2(node)) return null;
    const keys = [];
    let i2 = path2.length - 1, child = node, box2 = null;
    for (; i2 >= 0; child = path2[i2--]) {
      const p = path2[i2];
      if (p.type === "Property") {
        if (p.value !== child) return null;
        keys.push(p.computed ? null : nameOf(p.key));
      } else if (/^(Object|Array)Expression$/.test(p.type)) box2 = p;
      else if (p.type === "NewExpression" && p.callee.name === "Map" || method(p) === "fill" && p.arguments[0] === child || method(p) === "from" && p.arguments[1] === child || method(p) === "map" && p.arguments[0] === child || FN3.test(p.type) && p.body === child) {
        box2 ||= method(p) === "fill" ? child : p;
      } else if (p.type === "CallExpression" && member2(p.callee) && p.callee === path2[i2 + 1]) continue;
      else if (member2(p) && p.object === child) continue;
      else break;
    }
    const q = path2[i2];
    if (!q) return null;
    let name;
    if (q.type === "VariableDeclarator" && q.init === child) name = nameOf(q.id);
    else if (q.type === "AssignmentExpression" && q.operator === "=" && q.right === child) name = nameOf(q.left);
    else if (q.type === "PropertyDefinition" && q.value === child) name = nameOf(q.key);
    else return null;
    if (name === void 0 || path2.some((x) => x.type === "ForStatement" && x.init && inside5(node, x.init))) return null;
    const field = q.type === "PropertyDefinition" || member2(q.left) && !q.left.computed;
    const fits = (s2) => {
      if (v === 1 !== (s2.how === "product") || !s2.whenever && !s2.turns.some((l) => !inside5(node, l))) return false;
      if (s2.key === void 0) return !box2 && !field && s2.base === name;
      if (s2.key === null) return !!box2 && (s2.base === name || keys.includes(s2.base)) && alike4(box2);
      if (keys.length ? keys.find((k) => k !== null) !== s2.key : box2 || !field || name !== s2.key) return false;
      return !s2.base || !keys.length || s2.base === name || keys.includes(s2.base) || !/^(Object|Array)Expression$/.test(made3.get(s2.base)?.type);
    };
    const s = steps.find(fits);
    if (!s) return null;
    return { why: s.how === "count" ? "tally" : s.how, name: (s.key && keys.length === 1 ? name + "." + s.key : name).replace(/^#/, "this.#") };
  };
}
function scanTurns(ast, children3) {
  const out = /* @__PURE__ */ new Set();
  const ids2 = (n) => n.type === "Identifier" ? [n.name] : children3(n).flatMap(ids2);
  (function scan(n) {
    if (LOOP.test(n.type)) {
      const sets = [], temps = /* @__PURE__ */ new Map();
      (function look5(x) {
        if (x.type === "VariableDeclarator" && x.id.type === "Identifier" && x.init) temps.set(x.id.name, x.init);
        if (x.type === "AssignmentExpression" && x.operator === "=" && x.left.type === "Identifier") sets.push([x.left.name, x.right]);
        if (!FN3.test(x.type)) children3(x).forEach(look5);
      })(n.body);
      const names5 = new Set(sets.map((s) => s[0])), from2 = new Map([...names5].map((k) => [k, /* @__PURE__ */ new Set()]));
      for (const [k, right] of sets) {
        const seen2 = /* @__PURE__ */ new Set(), go = (r) => {
          for (const i2 of ids2(r)) {
            if (seen2.has(i2)) continue;
            seen2.add(i2);
            if (names5.has(i2)) from2.get(k).add(i2);
            if (temps.has(i2)) go(temps.get(i2));
          }
        };
        go(right);
      }
      const leads = (a, b, seen2 = /* @__PURE__ */ new Set()) => [...from2.get(a)].some((c) => c === b || !seen2.has(c) && (seen2.add(c), leads(c, b, seen2)));
      for (const [a, right] of sets) if (right.type === "Identifier" && right.name !== a && names5.has(right.name) && leads(right.name, a)) {
        out.add(a);
        out.add(right.name);
      }
    }
    children3(n).forEach(scan);
  })(ast);
  return out;
}

// src/neutral.js
var FN4 = /Function(Declaration|Expression)$/;
var LOOP2 = /^(For|ForOf|ForIn|While|DoWhile)Statement$/;
var member3 = (n) => n.type === "MemberExpression";
var called = (n, on, names5) => n.type === "CallExpression" && member3(n.callee) && !n.callee.computed && names5.test(n.callee.property.name) && (!on || n.callee.object.name === on);
var number3 = (n) => n.type === "Literal" && /^(number|bigint)$/.test(typeof n.value) || n.type === "UnaryExpression" && n.argument.type === "Literal";
var inside2 = (a, b) => a.start >= b.start && a.end <= b.end;
var MANY2 = 20;
var made = (n) => FN4.test(n.type) ? n : n.type === "CallExpression" && FN4.test(n.callee.type) && n.callee.body.type === "BlockStatement" ? n.callee.body.body.flatMap((s) => s.type === "ReturnStatement" && s.argument && FN4.test(s.argument.type) ? [s.argument] : [])[0] : void 0;
function scanNeutral(ast, children3) {
  const counts = scanCounts(ast, children3);
  const fns = /* @__PURE__ */ new Map(), steps = [], spots2 = /* @__PURE__ */ new Map(), moved = /* @__PURE__ */ new Set(), turned = scanTurns(ast, children3), inits = /* @__PURE__ */ new Map(), uses2 = /* @__PURE__ */ new Map(), sets = [], pushed = /* @__PURE__ */ new Set(), path = [];
  const has2 = (n, f) => f(n) || children3(n).some((c) => has2(c, f)), one2 = (n) => number3(n) && Number(n.value) === 1;
  (function scan(n) {
    const p = path[path.length - 1], home2 = () => path.findLast((q) => FN4.test(q.type)) || ast;
    if (n.type === "FunctionDeclaration" && n.id) fns.set(n.id.name, n);
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) {
      inits.set(n.id.name, inits.has(n.id.name) ? null : n.init);
      const f = made(n.init);
      if (f) fns.set(n.id.name, f);
    }
    const is = (x) => x.type === "Identifier" && x.name;
    const step2 = n.type === "UpdateExpression" ? is(n.argument) : n.type !== "AssignmentExpression" ? false : /^[-+]=$/.test(n.operator) && one2(n.right) ? is(n.left) : n.operator === "=" && is(n.left) && n.right.type === "BinaryExpression" && /^[-+]$/.test(n.right.operator) && (one2(n.right.right) && is(n.right.left) === is(n.left) || n.right.operator === "+" && one2(n.right.left) && is(n.right.right) === is(n.left)) && is(n.left);
    if (step2) steps.push({ name: step2, loops: path.filter((q) => LOOP2.test(q.type)) });
    const field = (x) => member3(x) && !x.computed && x.property.type === "Identifier" ? x.property.name : void 0;
    if (n.type === "UpdateExpression" && field(n.argument)) moved.add(n.argument.property.name);
    if (n.type === "AssignmentExpression" && field(n.left) && (n.operator !== "=" || !number3(n.right))) moved.add(n.left.property.name);
    if (member3(n) && n.computed) has2(n.property, (x) => {
      if (field(x) && !spots2.has(field(x))) spots2.set(field(x), n);
      return x.type === "CallExpression";
    });
    if (n.type === "AssignmentExpression" && n.operator === "=" && is(n.left) && called(n.right, "Math", /^(max|min)$/) && n.right.arguments.some((a) => is(a) === is(n.left)) && path.some((q) => LOOP2.test(q.type) || FN4.test(q.type))) turned.add(is(n.left));
    if (n.type === "AssignmentExpression" && n.operator === "=" && n.left.type === "ArrayPattern" && path.some((q) => LOOP2.test(q.type))) {
      const all4 = n.left.elements.map((e) => e && is(e));
      for (const x of all4) if (x && has2(n.right, (y) => y.type === "Identifier" && all4.includes(y.name))) turned.add(x);
    }
    if (n.type === "AssignmentExpression" && member3(n.left) && n.left.computed && n.left.object.type === "Identifier") sets.push({ name: n.left.object.name, right: n.right, fn: home2() });
    if (called(n, null, /^push$/) && n.arguments[0]?.type === "BinaryExpression" && has2(n.arguments[0], (x) => member3(x) && x.computed && x.object.name === n.callee.object.name)) pushed.add(n.callee.object.name);
    if (n.type === "Identifier" && p && !(p.type === "VariableDeclarator" && p.id === n) && !(member3(p) && !p.computed && p.property === n) && !(p.type === "Property" && !p.computed && p.key === n && !p.shorthand)) {
      const only = p.type === "MemberExpression" && p.object === n && (p.computed ? p.property.type !== "Literal" && !(path[path.length - 2]?.type === "AssignmentExpression" && path[path.length - 2].left === p) : p.property.name === "length") || called(p, "Object", /^(keys|hasOwn)$/) || p.type === "BinaryExpression" && p.operator === "in";
      uses2.set(n.name, (uses2.get(n.name) ?? true) && only);
    }
    path.push(n);
    children3(n).forEach(scan);
    path.pop();
  })(ast);
  const again2 = new Set([...fns].filter(([name, f]) => has2(f.body, (x) => x.type === "CallExpression" && x.callee.type === "Identifier" && x.callee.name === name)).map(([, f]) => f));
  const goesOn = (name) => sets.some((s) => s.name === name && s.right.type === "BinaryExpression" && has2(s.right, (x) => member3(x) && x.computed && x.object.name === name)) || pushed.has(name);
  const nameOf4 = (f) => [...fns].find(([, g]) => g === f)?.[0];
  const deeper = (n, name, left2 = 4) => has2(n, (x) => x.type === "Identifier" && (x.name === name || left2 > 0 && inits.get(x.name) && !FN4.test(inits.get(x.name).type) && deeper(inits.get(x.name), name, left2 - 1)));
  const memo2 = /* @__PURE__ */ new Map();
  for (const { name, right, fn } of sets) for (const f of again2) if ((f === fn || inside2(fn, f)) && deeper(right, nameOf4(f))) memo2.set(name, nameOf4(f));
  const answers = (f, but) => {
    let any = false;
    (function look5(n) {
      if (n.type === "ReturnStatement") {
        if (n !== but && n.argument && !(n.argument.type === "Literal") && !number3(n.argument) && !(n.argument.type === "Identifier" && /^(undefined|NaN|Infinity)$/.test(n.argument.name))) any = true;
      } else if (!FN4.test(n.type)) children3(n).forEach(look5);
    })(f.body);
    return any;
  };
  const folds = /* @__PURE__ */ new Map();
  for (const [name, f] of fns) for (let g = f, depth2 = 0; g && FN4.test(g.type); depth2++) {
    const names5 = g.params.map((p) => p.name);
    has2(f.body, (x) => {
      if (called(x, null, /^reduce(Right)?$/) && x.arguments[1]?.type === "Identifier" && names5.includes(x.arguments[1].name)) folds.set(name + "/" + depth2 + "/" + names5.indexOf(x.arguments[1].name), true);
      return false;
    });
    const b = g.body;
    g = b.type !== "BlockStatement" ? b : b.body.length === 1 && b.body[0].type === "ReturnStatement" ? b.body[0].argument : null;
  }
  const guard = (path2, q, fn, v) => {
    const i2 = path2.indexOf(q), at3 = path2[i2 - 1]?.type === "BlockStatement" && path2[i2 - 1].body.length === 1 ? i2 - 1 : i2, up = path2[at3 - 1];
    if (!fn || up?.type !== "IfStatement" || path2.indexOf(fn) > at3 || !answers(fn, q)) return null;
    if (v === 1 && !(up.test.type === "BinaryExpression" && /^(===?|<=?)$/.test(up.test.operator) && (number3(up.test.right) || number3(up.test.left)) && [up.test.left, up.test.right].some((x) => x.type === "Identifier"))) return null;
    return { test: up.test, when: up.consequent === path2[at3] };
  };
  return (node, value, path2, named2) => {
    const out = {}, p = path2[path2.length - 1], v = Number(value);
    if (!p) return out;
    if ((p.type === "BinaryExpression" && p.operator === "**" || p.type === "AssignmentExpression" && p.operator === "**=") && p.right === node || called(p, "Math", /^pow$/) && p.arguments[1] === node) out.exponent = true;
    let i2 = path2.length - 1, child = node;
    while (i2 >= 0 && (/^(Array|Object)Expression$|^Property$/.test(path2[i2].type) || path2[i2].type === "ConditionalExpression" && path2[i2].test !== child)) child = path2[i2--];
    const q = path2[i2] || p, fn = path2.findLast((q2) => FN4.test(q2.type));
    if (q.type === "ReturnStatement" || q.type === "ArrowFunctionExpression" && q.body === child) out.back = true;
    if (q.type === "VariableDeclarator" && child !== node && child.type !== "ConditionalExpression" && q.id.type === "Identifier") {
      const all4 = child.type === "ArrayExpression" ? child.elements : child.type === "ObjectExpression" ? child.properties.map((x) => x.value) : [];
      if (all4.length >= MANY2 && all4.every((x) => x && number3(x)) && uses2.get(q.id.name)) out.soft = { why: "entry", name: q.id.name, many: all4.length };
    }
    if (v !== 0 && v !== 1) return out;
    const often = path2.some((x) => LOOP2.test(x.type) || FN4.test(x.type));
    if (often && (out.back || q.type === "AssignmentExpression" && q.operator === "=" && (q.left.type === "Identifier" || member3(q.left) && q.left.computed) || called(q, null, /^push$/))) out.state = true;
    const soft = (why2, at3, more3) => {
      out.soft = { why: why2, at: at3 && [at3.start, at3.end], ...more3 };
    };
    if (out.back && again2.has(fn) && (q !== fn || child.type === "ConditionalExpression") && path2.slice(path2.indexOf(fn)).some((x) => /^(If|Switch)Statement$|^ConditionalExpression$/.test(x.type))) soft("bottom", null, { name: nameOf4(fn) });
    else if (q.type === "VariableDeclarator" && memo2.has(q.id.name) && child !== node) soft("memo", null, { name: memo2.get(q.id.name) });
    else if (v === 0 && p.type === "ConditionalExpression" && p.test !== node && !number3(p.consequent === node ? p.alternate : p.consequent)) soft("other", p.test, { when: p.consequent === node });
    else if (q.type === "ReturnStatement" && child === node && guard(path2, q, fn, v)) {
      const { test, when } = guard(path2, q, fn, v);
      soft("other", test, { when });
    } else if (called(p, "Math", /^(max|min)$/) && p.arguments.includes(node) && (v === 0 || p.callee.property.name === "min") && p.arguments.some((a) => a !== node && named2(a))) soft("floor", p, { least: p.callee.property.name === "max" });
    else if (q.type === "CallExpression" && q.callee !== child) {
      let f = q.callee, depth2 = 0;
      while (f.type === "CallExpression") {
        f = f.callee;
        depth2++;
      }
      if (f.type === "Identifier" && folds.has(f.name + "/" + depth2 + "/" + q.arguments.indexOf(child))) soft("fold", null, { name: f.name });
    } else if (q.type === "VariableDeclarator" && q.id.type === "ArrayPattern" && p === q.init && p.type === "ArrayExpression" && turned.has(q.id.elements[p.elements.indexOf(node)]?.name)) soft("start", null, { name: q.id.elements[p.elements.indexOf(node)].name });
    else if (q.type === "VariableDeclarator" && child === node && turned.has(q.id.name)) soft("start", null, { name: q.id.name });
    else if (v === 0 && child === node && q.type === "AssignmentExpression" && q.operator === "=" && member3(q.left) && !q.left.computed && moved.has(q.left.property.name) && spots2.has(q.left.property.name)) soft("spot", spots2.get(q.left.property.name).object, { name: q.left.property.name });
    else if (child === node && (q.type === "VariableDeclarator" && q.id.type === "Identifier" || q.type === "AssignmentExpression" && q.operator === "=" && q.left.type === "Identifier")) {
      const name = (q.id || q.left).name, scope = fn || ast;
      if (!path2.some((x) => x.type === "ForStatement" && x.init && inside2(node, x.init)) && steps.some((s) => s.name === name && s.loops.some((l) => inside2(l, scope) && !inside2(node, l)))) soft("counter", null, { name });
    }
    if (!out.soft && q.type === "VariableDeclarator" && q.id.type === "Identifier" && child === p && p.type === "ArrayExpression" && p.elements.length < 4 && p.elements.every((x) => x && number3(x)) && goesOn(q.id.name)) soft("start", null, { name: q.id.name });
    if (!out.soft) {
      const s = counts(node, path2);
      if (s) soft(s.why, null, { name: s.name });
    }
    return out;
  };
}

// src/wholly.js
var FN5 = /Function(Declaration|Expression)$/;
var BITS = /^(%|&|\||\^|<<|>>>?)$/;
var member4 = (n) => n.type === "MemberExpression";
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
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init && FN5.test(n.init.type)) fns.set(n.id.name, n.init);
  });
  const rounds2 = (n) => /^(\||\^|>>>?|<<)$/.test(n.operator) && n.right.type === "Literal" && n.right.value === 0;
  const step2 = (n) => n?.type === "UpdateExpression" || n?.type === "AssignmentExpression" && /^([-+*]|<<|>>>?)=$/.test(n.operator) && whole(n.right) || n?.type === "SequenceExpression" && n.expressions.some(step2);
  const parts2 = (n) => n.type === "Identifier" ? [n.name] : n.type === "BinaryExpression" && /^([-+*%&|^]|<<|>>>?)$/.test(n.operator) || n.type === "UnaryExpression" && /^[-+]$/.test(n.operator) ? children3(n).flatMap(parts2) : [];
  function* spots2(scope) {
    const list3 = [];
    each(scope, (n) => list3.push(n));
    for (const n of list3) {
      if (n.type === "ForStatement" && step2(n.update) && n.test) {
        const t = [];
        each(n.test, (c) => {
          if (c.type === "BinaryExpression" && /^[<>]=?$/.test(c.operator)) t.push(c.left, c.right);
        });
        yield* t;
      } else if (member4(n) && n.computed) yield n.property;
      else if ((n.type === "BinaryExpression" && BITS.test(n.operator) || n.type === "AssignmentExpression" && BITS.test(n.operator.slice(0, -1))) && !rounds2(n)) {
        yield n.left;
        yield n.right;
      } else if (/^(Call|New)Expression$/.test(n.type)) {
        if (/^(BigInt|Array)$/.test(n.callee.name) && n.arguments.length === 1) yield n.arguments[0];
        else if (member4(n.callee) && !n.callee.computed && COUNTS.test(n.callee.property.name)) yield* n.arguments;
      }
    }
  }
  const used = /* @__PURE__ */ new Map();
  for (const f of [ast, ...fns.values()]) used.set(f, new Set([...spots2(f)].flatMap(parts2)));
  const calls3 = new Map([ast, ...fns.values()].map((f) => {
    const l = [];
    each(f, (n) => {
      if (n.type === "CallExpression" && n.callee.type === "Identifier" && fns.has(n.callee.name)) l.push(n);
    });
    return [f, l];
  }));
  for (let more3 = true, left2 = 5; more3 && left2--; ) {
    more3 = false;
    for (const [f, l] of calls3) for (const c of l) {
      const g = fns.get(c.callee.name), own8 = params(g);
      c.arguments.forEach((a, i2) => {
        if (used.get(g).has(own8[i2])) {
          for (const x of parts2(a)) if (!used.get(f).has(x)) {
            used.get(f).add(x);
            more3 = true;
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
      const own8 = params(g);
      if (used.get(g).has(own8[p.arguments.indexOf(child)])) return "use";
      return p.arguments.length > 1 && p.arguments.every(whole) && own8.some((x) => used.get(g).has(x)) ? "with" : void 0;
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
  const p = plan(root3, leaf), seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n) || n === leaf || !p.isDep(n) || n.t === "lit") continue;
    seen2.add(n);
    if (n.t !== "op" || !/^([-+*]|neg|max|min)$/.test(n.op)) return false;
    stack.push(...kids(n));
  }
  return true;
}
function halved(root3, leaf) {
  const seen2 = /* @__PURE__ */ new Map(), is = (n) => n === leaf || n.t === "lit" && leaf.t === "lit" && n.id === leaf.id, stack = [[root3, 0]];
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top, below = kids(n);
    if (seen2.has(n) || is(n)) {
      if (!seen2.has(n)) seen2.set(n, 1);
      stack.pop();
      continue;
    }
    if (i2 < below.length) {
      top[1]++;
      if (!seen2.has(below[i2])) stack.push([below[i2], 0]);
      continue;
    }
    const from2 = below.filter((k) => seen2.get(k));
    stack.pop();
    seen2.set(n, !from2.length ? 0 : from2.some((k) => seen2.get(k) === 2) || n.t === "op" && (BITS.test(n.op) || /^(clz32|imul)$/.test(n.op)) && !(n.args.length === 2 && /^[|^<>]/.test(n.op) && n.args[1].v === 0) && from2.some((k) => Number.isInteger(k.v)) ? 2 : 1);
  }
  return seen2.get(root3) === 2;
}

// src/honest.js
var MATH = /^(\+|-|\*|\/|%|\*\*|<<|>>|>>>|&|\||\^)$/;
var TABLE = /0123456789|abcdefghijklmnopqrstuvwxyz/i;
var inOrder = (t) => (/^\d{5,}$/.test(t) || /^([a-z]{10,}|[A-Z]{10,})$/.test(t)) && [...t].every((c, i2) => !i2 || c > t[i2 - 1]);
var table = (t) => inOrder(t) || TABLE.test(t) && /^[\w+/=.-]+$/.test(t) && new Set(t).size === t.length;
var FN6 = /Function(Declaration|Expression)$/;
var member5 = (n) => n.type === "MemberExpression";
var owner = (n) => member5(n) ? owner(n.object) : n.type === "Identifier" ? n.name : void 0;
function scanTables(ast, children3) {
  const made3 = /* @__PURE__ */ new Map(), sets = [], out = /* @__PURE__ */ new Set(), has2 = (n, name) => n.type === "Identifier" && n.name === name || children3(n).some((c) => has2(c, name));
  (function scan(n) {
    if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && n.init) made3.set(n.id.name, n.init);
    if (n.type === "AssignmentExpression" && member5(n.left) && n.left.computed && owner(n.left)) sets.push([owner(n.left), n.right]);
    children3(n).forEach(scan);
  })(ast);
  for (const [name, right] of sets) if (has2(right.type === "Identifier" && made3.get(right.name) || right, name)) out.add(name);
  return out;
}
function scanPlaces(ast, children3) {
  const tables = scanTables(ast, children3), neutral = scanNeutral(ast, children3);
  const named2 = (n) => member5(n) && !n.computed && /^(Math|Number)$/.test(n.object.name) ? false : n.type === "Identifier" ? !/^(Infinity|NaN|undefined|Math|Number)$/.test(n.name) : children3(n).some(named2);
  return (node, value, path) => {
    const p = path[path.length - 1], out = /^(number|bigint)$/.test(typeof value) ? neutral(node, value, path, named2) : {};
    if (!p) return out;
    if (p.type === "AssignmentExpression" && p.operator !== "=") out.grows = true;
    if (p.type === "LogicalExpression" && p.operator !== "&&" && p.right === node && (value === 0 || value === "")) out.never = "blank";
    else if (typeof value !== "number") return out;
    else if (p.type === "CallExpression" && Math.abs(value) <= 1 && Number.isInteger(value) && p.arguments[1] === node && member5(p.callee) && /^reduce(Right)?$/.test(p.callee.property.name)) out.never = "first";
    else if (value === 0 && p.type === "AssignmentExpression" && p.operator === "=" && member5(p.left) && p.left.computed && tables.has(owner(p.left))) out.never = "base";
    for (let i2 = path.length - 1, child = node; i2 >= 0; child = path[i2--]) {
      const q = path[i2];
      if (q.type === "UnaryExpression") continue;
      if (q.type !== "BinaryExpression" || !MATH.test(q.operator)) break;
      if (named2(q.left === child ? q.right : q.left)) {
        out.works = !(q.operator === "-" && q.left === node && Math.abs(value) > 1);
        break;
      }
    }
    if (!Number.isInteger(value) && String(value).replace(/e.*|^-?0?\.0*|\D/g, "").length >= 14 && path.some((q) => FN6.test(q.type)) && !path.some((q) => q.type === "Property")) out.works = true;
    return out;
  };
}
function within3(root3, f, stop) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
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
    const parts2 = flat(root3), i2 = parts2.findIndex((p) => p.t === "lit" && p.id === lit.id);
    if (/^[\da-f]/i.test(parts2[i2 + 1]?.v)) return "prefix";
  }
  const split3 = c.kind === "number" && Number.isInteger(c.from) && !Number.isInteger(c.to) && typeof c.to === "number", little = split3 && Math.abs(c.to - c.from);
  if (split3 && lit.exponent) return "power";
  if (split3 && lit.back && little <= 1e-9 * Math.max(1, Math.abs(c.from))) return "noise";
  if (c.kind !== "number" || !c.leaf || !c.goal || c.goal === c.leaf) return null;
  const was = c.goal.v, now2 = replay(c.goal, c.leaf, c.to);
  if (rest(c.goal) && (Math.abs(now2) < 1e-9 || Math.abs(c.to) > 1e6 * Math.max(1, Math.abs(c.from)))) return "rest";
  if (split3 && little <= 1e-6 && Number.isInteger(was) && Number.isInteger(now2) && Math.abs(now2 - was) >= 1) return "dust";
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
  tally: (code2, o) => `The only change Backwrite found for this is to ${code2}, where the counting in \`${o.name}\` starts. It goes up when there is something to count.`,
  sum: (code2, o) => `The only change Backwrite found for this is to ${code2}, which \`${o.name}\` begins from. What you want has to come from what is added to it.`,
  product: (code2, o) => `The only change Backwrite found for this is to ${code2}, which \`${o.name}\` begins from. What you want has to come from what it is multiplied by.`,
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
var FN7 = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/;
var LOOP3 = /^(For|ForOf|ForIn|While|DoWhile)Statement$/;
var simple = (n) => n?.type === "Identifier";
var names3 = (n) => !n ? [] : n.type === "Identifier" ? [n.name] : n.type === "ObjectPattern" ? n.properties.flatMap((p) => names3(p.value || p)) : n.type === "ArrayPattern" ? n.elements.flatMap(names3) : n.type === "AssignmentPattern" ? names3(n.left) : n.type === "RestElement" ? names3(n.argument) : [];
function scanOnce(ast, children3) {
  const found = /* @__PURE__ */ new Set(), frames = [];
  const lets = (list3) => list3.flatMap((s) => s.type === "VariableDeclaration" && s.kind !== "var" ? s.declarations.flatMap((d) => names3(d.id)) : s.type === "ClassDeclaration" || s.type === "FunctionDeclaration" ? names3(s.id) : []);
  const vars = (n) => (n.type === "VariableDeclaration" && n.kind === "var" ? n.declarations.flatMap((d) => names3(d.id)) : []).concat(children3(n).filter((c) => !FN7.test(c.type) && c.type !== "ClassBody").flatMap(vars));
  const inside5 = (kind, list3, go) => {
    frames.push({ kind, names: new Set(list3) });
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
    const all4 = (list3) => list3.filter(Boolean).forEach(walk3);
    if (FN7.test(n.type)) return inside5("function", [...n.params.flatMap(names3), ...vars(n.body)], () => all4([...n.params, n.body]));
    if (n.type === "ForStatement") return inside5(null, n.init?.type === "VariableDeclaration" ? lets([n.init]) : [], () => {
      all4([n.init]);
      inside5("loop", [], () => all4([n.test, n.update, n.body]));
    });
    if (n.type === "ForOfStatement" || n.type === "ForInStatement") {
      all4([n.right]);
      return inside5("loop", n.left.type === "VariableDeclaration" ? lets([n.left]) : [], () => all4([n.left, n.body]));
    }
    if (LOOP3.test(n.type)) return inside5("loop", [], () => all4([n.test, n.body]));
    if (n.type === "BlockStatement" || n.type === "SwitchStatement") return inside5(null, lets(n.body || n.cases.flatMap((c) => c.consequent)), () => all4(children3(n)));
    all4(children3(n));
  }
  frames.push({ kind: "function", names: /* @__PURE__ */ new Set() });
  walk3(ast);
  return found;
}

// src/unseen.js
var FN8 = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/;
var SUM2 = /^(\*\*|[-+*/%&|^]|<<|>>>?)$/;
var RANK = /^([!=]==?|[<>]=?)$/;
var MATHS = /* @__PURE__ */ new Set(["floor", "ceil", "round", "trunc", "abs", "min", "max", "sqrt", "sign", "pow"]);
function resolve(ast, children3) {
  const scopes = /* @__PURE__ */ new Map(), bindings = /* @__PURE__ */ new Set(), of = /* @__PURE__ */ new Map(), uses2 = [];
  let bad = false;
  const scope = (node, fn, up) => {
    const s = { node, fn, up, names: /* @__PURE__ */ new Map() };
    scopes.set(node, s);
    return s;
  };
  const declare = (s, name, decl, odd3) => {
    let b = s.names.get(name);
    if (!b) {
      s.names.set(name, b = { name, decls: [], odd: false, uses: [] });
      bindings.add(b);
    }
    b.decls.push(decl);
    if (odd3) b.odd = true;
  };
  const pattern = (p, make3) => {
    if (!p) return;
    if (p.type === "Identifier") make3(p.name);
    else if (p.type === "ObjectPattern") p.properties.forEach((q) => pattern(q.type === "RestElement" ? q.argument : q.value, make3));
    else if (p.type === "ArrayPattern") p.elements.forEach((q) => pattern(q, make3));
    else if (p.type === "AssignmentPattern") pattern(p.left, make3);
    else if (p.type === "RestElement") pattern(p.argument, make3);
  };
  const outer = (s) => {
    while (!s.fn) s = s.up;
    return s;
  };
  (function walk3(n, s, parent) {
    if (n.type === "WithStatement" || n.type === "Identifier" && n.name === "eval") bad = true;
    if (FN8.test(n.type)) {
      if (n.type === "FunctionDeclaration") {
        declare(s, n.id.name, { fn: n }, !s.fn);
        if (!s.fn) declare(outer(s), n.id.name, { fn: n }, true);
      }
      if (n.type === "FunctionExpression" && n.id) {
        s = scope({ of: n }, false, s);
        declare(s, n.id.name, { fn: n }, true);
      }
      const inner2 = scope(n, true, s);
      if (n.type !== "ArrowFunctionExpression") declare(inner2, "arguments", {}, true);
      n.params.forEach((p) => pattern(p, (name) => declare(inner2, name, {}, true)));
      n.params.forEach((p) => walk3(p, inner2, n));
      if (n.body.type === "BlockStatement") {
        scopes.set(n.body, inner2);
        n.body.body.forEach((c) => walk3(c, inner2, n.body));
      } else walk3(n.body, inner2, n);
      return;
    }
    if (/^Class/.test(n.type) && n.type !== "ClassBody") {
      if (n.type === "ClassDeclaration") declare(s, n.id.name, {}, true);
      if (n.id) {
        s = scope(n, false, s);
        declare(s, n.id.name, {}, true);
      }
    }
    if (n.type === "BlockStatement" || n.type === "SwitchStatement" || n.type === "ForStatement" || n.type === "ForInStatement" || n.type === "ForOfStatement" || n.type === "CatchClause") {
      s = scope(n, false, s);
      if (n.type === "CatchClause") pattern(n.param, (name) => declare(s, name, {}, true));
    }
    if (n.type === "StaticBlock") s = scope(n, true, s);
    if (n.type === "VariableDeclaration") {
      const to = n.kind === "var" ? outer(s) : s, loop = /^For(In|Of)Statement$/.test(parent.type) && parent.left === n;
      for (const d of n.declarations) pattern(d.id, (name) => declare(to, name, { d, constant: n.kind === "const" }, d.id.type !== "Identifier" || loop || !/^(var|let|const)$/.test(n.kind)));
    }
    children3(n).forEach((c) => walk3(c, s, n));
  })(ast, scope(ast, true, null), null);
  if (bad) return null;
  const path = [];
  (function walk3(n, s) {
    if (scopes.has(n)) s = scopes.get(n);
    if (n.type === "Identifier") {
      let q = s;
      while (q && !q.names.has(n.name)) q = q.up;
      const b = q?.names.get(n.name) ?? null;
      of.set(n, b);
      if (b) {
        b.uses.push({ n, path: path.slice(-40), long: path.length > 40 });
      }
      return;
    }
    path.push(n);
    if (n.type === "FunctionExpression" && n.id) {
      const f = n;
      for (const c of children3(f)) {
        if (c !== f.id) walk3(c, scopes.get(f));
      }
    } else for (const c of children3(n)) {
      if (c === n.key && !n.computed && /^(Property|PropertyDefinition|MethodDefinition)$/.test(n.type) && !n.shorthand) continue;
      if (c === n.property && !n.computed || c === n.label && /^(Break|Continue|Labeled)Statement$/.test(n.type) || c === n.id && FN8.test(n.type)) continue;
      if (n.type === "Property" && n.shorthand && c === n.key && n.key !== n.value) continue;
      walk3(c, s);
    }
    path.pop();
  })(ast, scopes.get(ast));
  return { bindings, of, global: (name) => ![...bindings].some((b) => b.name === name) };
}
function scanUnseen(ast, children3) {
  const none = { plain: /* @__PURE__ */ new Set(), number: /* @__PURE__ */ new Set(), straight: /* @__PURE__ */ new Set(), maths: /* @__PURE__ */ new Set() }, r = resolve(ast, children3);
  if (!r) return none;
  const { bindings, of } = r, math = r.global("Math");
  const single2 = (b) => !b.odd && b.decls.every((x) => x.d);
  const info = /* @__PURE__ */ new Map();
  const isMath = (n) => math && n.type === "CallExpression" && !n.optional && n.callee.type === "MemberExpression" && !n.callee.computed && n.callee.object.type === "Identifier" && n.callee.object.name === "Math" && MATHS.has(n.callee.property.name) && n.arguments.every((a) => a.type !== "SpreadElement");
  for (const b of bindings) if (single2(b)) {
    const x = { from: [], to: /* @__PURE__ */ new Set(), place: false };
    let ok = true;
    for (const { d } of b.decls) if (d.init) x.from.push(d.init);
    for (const { n, path, long } of b.uses) {
      let c = n, i2 = path.length - 1, up = path[i2];
      if (long) {
        ok = false;
        break;
      }
      if (up.type === "VariableDeclarator" && up.id === n) continue;
      if (up.type === "AssignmentExpression" && up.left === n) {
        x.from.push(up);
        c = up;
        up = path[--i2];
      } else if (up.type === "UpdateExpression") {
        c = up;
        up = path[--i2];
      }
      for (; ; c = up, up = path[--i2]) {
        if (!up) {
          ok = false;
          break;
        }
        const t = up.type;
        if (t === "ExpressionStatement") break;
        if (t === "BinaryExpression") {
          if (RANK.test(up.operator)) break;
          if (SUM2.test(up.operator)) continue;
          ok = false;
          break;
        }
        if (t === "UnaryExpression") {
          if (/^(!|typeof|void)$/.test(up.operator)) break;
          if (/^[-+~]$/.test(up.operator)) continue;
          ok = false;
          break;
        }
        if (t === "MemberExpression" && up.computed && up.property === c) {
          x.place = true;
          break;
        }
        if (/^(If|While|DoWhile)Statement$/.test(t) && up.test === c) break;
        if (t === "ForStatement") break;
        if (t === "ConditionalExpression") {
          if (up.test === c) break;
          continue;
        }
        if (t === "LogicalExpression") continue;
        if (t === "SequenceExpression") {
          if (up.expressions[up.expressions.length - 1] !== c) break;
          continue;
        }
        if (isMath(up)) continue;
        if (t === "VariableDeclarator" && up.init === c && up.id.type === "Identifier") {
          const y = of.get(up.id);
          if (y) x.to.add(y);
          else ok = false;
          break;
        }
        if (t === "AssignmentExpression" && up.right === c && up.left.type === "Identifier") {
          const y = of.get(up.left);
          if (!y) {
            ok = false;
            break;
          }
          if (y !== b) x.to.add(y);
          continue;
        }
        ok = false;
        break;
      }
      if (!ok) break;
    }
    if (ok) info.set(b, x);
  }
  let numbers3 = new Set(info.keys());
  const number6 = (n) => {
    switch (n.type) {
      case "Literal":
        return typeof n.value === "number";
      case "Identifier":
        return numbers3.has(of.get(n));
      case "BinaryExpression":
        return SUM2.test(n.operator) && number6(n.left) && number6(n.right);
      case "UnaryExpression":
        return /^[-+~]$/.test(n.operator) && number6(n.argument);
      case "UpdateExpression":
        return number6(n.argument);
      case "MemberExpression":
        return !n.computed && n.property.name === "length";
      case "ConditionalExpression":
        return number6(n.consequent) && number6(n.alternate);
      case "AssignmentExpression":
        return n.left.type === "Identifier" && (n.operator === "=" ? number6(n.right) : SUM2.test(n.operator.slice(0, -1)) && number6(n.right) && number6(n.left));
      case "CallExpression":
        return isMath(n) && n.arguments.every(number6);
    }
    return false;
  };
  for (let more3 = true; more3; ) {
    more3 = false;
    for (const b of numbers3) if (!info.get(b).from.every(number6)) {
      numbers3.delete(b);
      more3 = true;
    }
  }
  for (let more3 = true; more3; ) {
    more3 = false;
    for (const [b, x] of info) if (x.place && !numbers3.has(b) || [...x.to].some((y) => !info.has(y) || x.place !== info.get(y).place && info.get(y).place && !numbers3.has(b))) {
      info.delete(b);
      more3 = true;
    }
  }
  const plain2 = /* @__PURE__ */ new Set(), number22 = /* @__PURE__ */ new Set(), straight = /* @__PURE__ */ new Set(), maths = /* @__PURE__ */ new Set();
  for (const b of info.keys()) {
    for (const { n } of b.uses) {
      plain2.add(n);
      if (numbers3.has(b)) number22.add(n);
    }
  }
  const mine = (b) => b && b.decls.length === 1 && (b.decls[0].fn ? !b.odd : !b.odd && b.decls[0].constant && b.decls[0].d.init && FN8.test(b.decls[0].d.init.type)) && !b.uses.some(({ n, path }) => {
    const up = path[path.length - 1];
    return up.type === "UpdateExpression" || up.type === "AssignmentExpression" && up.left === n || /Pattern$|^For(In|Of)Statement$/.test(up.type) || up.type === "Property" && path[path.length - 2].type === "ObjectPattern";
  });
  const known4 = /* @__PURE__ */ new Map();
  for (const b of bindings) if (!b.odd && mine(b)) known4.set(b, true);
  (function walk3(n) {
    if (isMath(n)) maths.add(n);
    if (n.type === "CallExpression" && !n.optional && n.callee.type === "Identifier" && known4.has(of.get(n.callee))) straight.add(n);
    children3(n).forEach(walk3);
  })(ast);
  return { plain: plain2, number: number22, straight, maths };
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
var FN9 = /* @__PURE__ */ new Set(["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"]);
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
  const whole2 = /* @__PURE__ */ new Map(), method2 = (n) => n.type === "MethodDefinition" || n.type === "Property" && (n.method || n.kind !== "init");
  const lits = [], byNode = /* @__PURE__ */ new Map(), reassigned = /* @__PURE__ */ new Set(), names5 = [];
  (function scan(n) {
    if (n.type === "AssignmentExpression" && n.left.type === "Identifier") reassigned.add(n.left.name);
    if (n.type === "UpdateExpression" && n.argument.type === "Identifier") reassigned.add(n.argument.name);
    children(n).forEach(scan);
  })(ast);
  const path = [], says2 = scanStarts(ast, src, children), tallies = scanTallies(ast, src, children, once2), places = scanPlaces(ast, children), wholly = scanWhole(ast, children);
  function describe(node) {
    let role = null, label2 = "", begins = false, turns2 = false, bare4 = false, nil = false;
    let child = node;
    for (let i2 = path.length - 1; i2 >= 0; i2--) {
      const p = path[i2], s = says2(p, child === node, child);
      nil ||= !!s.nil && (child === node || begins);
      begins ||= !!s.begins;
      turns2 ||= !!s.turns;
      bare4 ||= !!s.bare;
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
      } else if (/^JSX/.test(p.type)) {
        role ??= "arg";
        if (p.type === "JSXAttribute") label2 = "." + p.name.name + label2;
        else break;
      } else {
        role ??= "formula";
        if (label2) break;
        else break;
      }
      child = p;
    }
    return { role: role || "formula", label: label2.replace(/^\./, ""), begins, turns: turns2, bare: bare4, nil };
  }
  function add2(node, kind, value, start2, end) {
    const d = describe(node), parent = path[path.length - 1];
    const lit = { id: lits.length, kind, value, start: start2, end, raw: src.slice(start2, end), ...d, ...places(node, value, path), tally: tallies.get(node), whole: kind === "num" ? wholly(node, value, path) : void 0, ...node.also, tight: !!parent && (parent.type === "BinaryExpression" || parent.type === "UnaryExpression" || parent.type === "MemberExpression") };
    lits.push(lit);
    byNode.set(node, lit);
  }
  ;
  (function walk3(n, parent) {
    if (n.directive) return;
    if (method2(n)) whole2.set(n.value, wholeOf(n, src));
    if (n.type === "ClassBody") whole2.set(n, [parent.start, parent.end]);
    if (isNeg(n)) return add2(n, "num", -n.argument.value, n.start, n.end);
    if (isNum(n)) return add2(n, "num", n.value, n.start, n.end);
    if (isStr(n)) return add2(n, "str", n.value, n.start, n.end);
    if (n.type === "TemplateElement") return add2(n, "tpl", n.value.cooked, n.start, n.end);
    path.push(n);
    for (const c of children(n)) {
      if (n.type === "Property" && parent.type === "ObjectExpression" && c === n.key && !n.computed && (n.shorthand || n.method || (c.name ?? c.value) !== "__proto__")) names5.push([c, { kind: "key", value: String(c.name ?? c.value), start: c.start, end: c.end, raw: src.slice(c.start, c.end), short: n.shorthand, ...c.also, ...describe(c) }]);
      if ((n.type === "Property" || n.type === "PropertyDefinition" || n.type === "MethodDefinition") && c === n.key && !n.computed) continue;
      if (n.type === "Property" && n.shorthand && c === n.key) continue;
      walk3(c, n);
    }
    path.pop();
  })(ast, null);
  const nameIds = new Map(names5.map(([node, l]) => [node, lits.push({ id: lits.length, ...l }) - 1]));
  return { lits, byNode, nameIds, whole: whole2 };
}
function merge(all4) {
  const lits = [], byNode = /* @__PURE__ */ new Map(), nameIds = /* @__PURE__ */ new Map(), whole2 = /* @__PURE__ */ new Map();
  for (const a of all4) {
    const n = lits.length;
    for (const l of a.lits) {
      l.id += n;
      lits.push(l);
    }
    for (const [k, v] of a.byNode) byNode.set(k, v);
    for (const [k, v] of a.nameIds) nameIds.set(k, v + n);
    for (const [k, v] of a.whole) whole2.set(k, v);
  }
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
function compile(src, explain = false, page = null, given3) {
  return make2(src, explain, page, null, null, given3);
}
var compileInner = (src, at3) => make2(src, false, null, at3);
function make2(src, explain, page, inner2, unit3, given3) {
  const T = inner2 ? inner2.name : unit3 ? unit3.name : nameFor(src), alien = inner2 || unit3?.lib;
  let ast;
  try {
    ast = unit3 ? unit3.ast : given3 ? given3.ast : inner2 ? new Inner({ ecmaVersion: "latest", sourceType: "script", strict: inner2.strict, allowSuperOutsideMethod: true, checkPrivateFields: false, allowHashBang: true }, src).parse() : parse3(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: true });
  } catch (e) {
    if (/'import' and 'export'/.test(e.message)) e.message = "import and export are not supported yet. Paste a plain script.";
    throw e;
  }
  const once2 = unit3 ? new Set(ast.body.flatMap((m) => [...scanOnce(m, children)])) : scanOnce(ast, children);
  const { lits, byNode, nameIds, whole: whole2 } = alien ? unwritten2(ast, src) : unit3 ? merge(ast.body.map((m) => annotate(m, src, once2))) : annotate(ast, src, once2), here = home(src);
  const unseen = explain || alien || unit3 ? { plain: /* @__PURE__ */ new Set(), number: /* @__PURE__ */ new Set(), straight: /* @__PURE__ */ new Set(), maths: /* @__PURE__ */ new Set() } : scanUnseen(ast, children);
  const note2 = (n) => noteFor(here, ...whole2.get(n) || [n.start, n.end]);
  const named2 = unit3?.named || /\b(?:keys|entries|ownKeys|getOwnPropertyNames|in)\b/.test(src);
  const sites = inner2 ? inner2.sites : unit3 ? [...unit3.sites] : [], marks = unit3 ? [...unit3.marks] : [], doc = unit3?.lib ? { doc: src } : null;
  const own8 = ast.body.some((s) => s.directive === "use strict");
  const plainMethods = /* @__PURE__ */ new Set();
  let maker = false;
  let temps = [], tempN = inner2 ? inner2.from : unit3 ? unit3.from : 0, strict = own8 || !!inner2?.strict, parent = inner2?.parent ?? null, gives = null, special = null;
  const temp = () => {
    const t = T + ++tempN;
    temps.push(t);
    return t;
  };
  const spots2 = (n) => ({ start: n.start, end: n.end, ...n.type === "CallExpression" && { of: [n.callee.start, n.callee.end], ...n.callee.object && { on: [n.callee.object.start, n.callee.object.end] }, ...n.arguments[0] && { arg: [n.arguments[0].start, n.arguments[0].end] } } });
  const site3 = (n) => {
    sites.push(inner2 ? { ...inner2.call, strict, text: { src, ...spots2(n) } } : { ...spots2(n), strict, ...doc && { ...doc, text: { src, ...spots2(n) } } });
    return sites.length - 1;
  };
  let valued = !!inner2;
  const mark2 = (n, extra2) => explain ? "," + (marks.push({ start: n.start, end: n.end, ...extra2, ...doc }) - 1) : "";
  const sum3 = (n) => explain ? ",void 0" + mark2(n) : "";
  const member7 = (n) => mark2(n, { of: [n.object.start, n.object.end] });
  const decl = (list3) => list3.length ? `let ${list3.join(",")};` : "";
  function splice2(node, reps, from2 = node.start, to = node.end) {
    reps.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let out = "", at3 = from2;
    for (const [s, e, text] of reps) {
      out += src.slice(at3, s);
      if (/[\w$]$/.test(out) && /^[\w$]/.test(text) && !/[\w$]/.test(src[s] || "")) out += " ";
      out += text;
      at3 = e;
    }
    return out + src.slice(at3, to);
  }
  const rep = (n, text) => [n.start, n.end, text];
  const generic = (n, list3 = children(n)) => splice2(n, list3.map((c) => rep(c, gen(c))));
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
  const makes = (n) => n.type !== "ArrowFunctionExpression" && !n.generator && !n.async && !plainMethods.has(n);
  const OBJECTS = /^(Object|Array|Function|ArrowFunction|Class|New)Expression$|^ThisExpression$/;
  function fn(n) {
    const outer = temps, was = [strict, gives, valued], before2 = maker;
    maker = makes(n);
    valued = false;
    strict ||= n.body.type === "BlockStatement" && n.body.body.some((s) => s.directive === "use strict");
    gives = n.generator || n.async ? null : special;
    special = null;
    const mine = gives, own9 = strict ? STRICT : MARK;
    gives = null;
    const params = n.params.map((p) => rep(p, pattern(p)));
    temps = [];
    gives = mine;
    let text;
    if (n.body.type === "BlockStatement") {
      const dirs2 = n.body.body.filter((s) => s.directive);
      const cut2 = dirs2.length ? dirs2[dirs2.length - 1].end : n.body.start + 1;
      const stmts = n.body.body.filter((s) => !s.directive).map((s) => rep(s, gen(s)));
      const head = [cut2, cut2, (dirs2.length ? ";" : own9) + (gives && gives !== "plain" ? `const ${T}g=${T}.asked();` : "") + decl(temps)];
      const first = dirs2.length ? [[n.body.start + 1, n.body.start + 1, own9]] : [];
      text = splice2(n, [...params, ...first, head, ...stmts, [n.body.end - 1, n.body.end - 1, note2(n)]]);
    } else {
      const from2 = n.params.length ? n.params[n.params.length - 1].end : n.start;
      const arrow = src.slice(from2, n.body.start).lastIndexOf("=>") + from2 + 2;
      const body2 = gen(n.body);
      const inner3 = (gives ? `${T}.give(${gives === "plain" ? 0 : T + ".asked()"},` : "") + splice2(n, [rep(n.body, body2)], arrow, n.end) + (gives ? ")" : "");
      text = splice2(n, [...params, [arrow, n.end, `{${own9}${decl(temps)}return (${inner3});${note2(n)}}`]]);
    }
    temps = outer;
    [strict, gives, valued] = was;
    maker = before2;
    return text;
  }
  const key = (m) => m.computed ? unit3?.lib && m.property.type === "Literal" ? src.slice(m.property.start, m.property.end) : gen(m.property) : JSON.stringify(m.property.name);
  const native3 = (m) => m.object.type === "Super" || m.property.type === "PrivateIdentifier";
  const quiet = (n) => /^(Identifier|Literal|ThisExpression|TemplateElement|FunctionExpression|ArrowFunctionExpression|MetaProperty)$/.test(n.type) || !/^(Call|New|Assignment|Update|Yield|Await|TaggedTemplate|Import|Class)Expression$|^SpreadElement$/.test(n.type) && children(n).every(quiet);
  function method2(o, k, n) {
    if (n.arguments.every(quiet) || n.callee.object.type === "Identifier" && /^(Math|console|JSON|Object|Number|Array|String|Promise)$/.test(n.callee.object.name)) return `${T}.callm(${o},${k},${args(n.arguments)},${site3(n)})`;
    const [a, b, c] = [temp(), temp(), temp()];
    return `(${a}=${o},${b}=${k},${c}=${T}.look(${a},${b}),${T}.callm(${a},${b},${args(n.arguments)},${site3(n)},${c}))`;
  }
  const args = (list3) => "[" + list3.map(gen).join(",") + "]";
  const test = (n) => explain ? `${T}.t(${gen(n)}${checks(n) ? "" : mark2(n)})` : sure(n);
  const SUM3 = /^(\*\*|[-+*/%&|^]|<<|>>>?)$/, RANK3 = /^([!=]==?|[<>]=?)$/;
  const bare4 = (n) => {
    if (unseen.plain.has(n)) return ` ${n.name}`;
    if (n.type === "AssignmentExpression" && unseen.plain.has(n.left) || n.type === "UpdateExpression" && unseen.plain.has(n.argument)) return gen(n);
    if (n.type === "Literal" && (typeof n.value === "number" || typeof n.value === "string")) return ` ${src.slice(n.start, n.end)}`;
    if (n.type === "BinaryExpression" && (SUM3.test(n.operator) || RANK3.test(n.operator))) return `(${bare4(n.left)}${n.operator} ${bare4(n.right)})`;
    if (n.type === "UnaryExpression" && /^[-+~]$/.test(n.operator)) return `(${n.operator} ${bare4(n.argument)})`;
    if (n.type === "UnaryExpression" && /^(typeof|!)$/.test(n.operator)) return gen(n);
    if (unseen.maths.has(n)) {
      const text = ` ${src.slice(n.callee.start, n.callee.end)}(${n.arguments.map(bare4).join()})`;
      site3(n);
      return text;
    }
    return `${T}.u(${gen(n)})`;
  };
  const fuses = (o, r) => !explain && (o === "+" || o === "-") && r.type === "BinaryExpression" && r.operator === "*" && !known4(r.left) && !known4(r.right) && !byNode.has(r);
  const known4 = (n) => n.type === "Literal" && (typeof n.value === "boolean" || n.raw === "null");
  const sure = (n) => n.type === "LogicalExpression" && n.operator !== "??" ? `(${sure(n.left)}${n.operator}${sure(n.right)})` : n.type === "UnaryExpression" && n.operator === "!" ? `(!${sure(n.argument)})` : n.type === "BinaryExpression" && (SUM3.test(n.operator) || RANK3.test(n.operator)) ? bare4(n) : `${T}.t(${gen(n)})`;
  let twice = false;
  const within5 = (n, re) => re.test(n.type) || children(n).some((c) => within5(c, re));
  const counted = (n) => n.type === "Identifier" ? unseen.number.has(n) : n.type === "BinaryExpression" ? SUM3.test(n.operator) && counted(n.left) && counted(n.right) : n.type === "Literal" && typeof n.value === "number";
  function spot5(m) {
    const p = m.property, o = gen(m.object);
    if (m.computed && p.type === "BinaryExpression" && counted(p)) return [o, bare4(p)];
    if (explain || twice || !m.computed || p.type !== "BinaryExpression" || !SUM3.test(p.operator) || p.end - p.start > 60 || within5(p, /^(Call|New|TaggedTemplate|Class|Function|ArrowFunction)Expression$/)) return [o, key(m)];
    twice = true;
    try {
      const t = temp();
      return [`(${t}=${o})`, `(${T}.list(${t})?${bare4(p)}:${gen(p)})`];
    } finally {
      twice = false;
    }
  }
  const direct = (n) => n.callee.type === "Identifier" && n.callee.name === "eval" && !n.optional;
  function evaluate(n) {
    const a = args(n.arguments), s = site3(n);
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
        return `${T}.get(${o},${key(n2)}${member7(n2)})`;
      }
      if (n2.type === "CallExpression") {
        const c = n2.callee;
        if (direct(n2)) return evaluate(n2);
        if (c.type === "MemberExpression" && !native3(c)) {
          let o = walk3(c.object);
          if (c.optional) o = guard(o);
          if (n2.optional) {
            const r = guard(`${T}.ref(${o},${key(c)})`, true);
            return `${T}.callref(${r},${args(n2.arguments)},${site3(n2)})`;
          }
          return method2(o, key(c), n2);
        }
        let f = walk3(c);
        if (n2.optional) f = guard(f);
        return `${T}.call(${f},${args(n2.arguments)},${site3(n2)})`;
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
    for (const c of children(n)) walk3(c, FN9.has(c.type) ? null : (n.type === "IfStatement" || n.type === "ConditionalExpression") && c !== n.test ? { test: n.test, was: c === n.consequent } : b);
  })(ast, null);
  const fixed2 = unit3?.lib ? unit3.fixed : null, starts = /* @__PURE__ */ new Set();
  const keepNumber = (n) => {
    const v = isNeg(n) ? -n.argument.value : n.value, k = `${Object.is(v, -0) ? "-0" : v} ${unit3.owner(n.start)}`;
    if (!fixed2.has(k)) fixed2.set(k, fixed2.size);
    return `${T}c[${fixed2.get(k)}]`;
  };
  function gen(n) {
    const lit = byNode.get(n);
    if (lit) return `${T}.L(${lit.id})`;
    if (unit3) {
      const text = unit3.hook(n, api);
      if (text !== void 0) return text;
    }
    if (fixed2 && (isNum(n) || isNeg(n)) && typeof (n.value ?? n.argument.value) === "number") return starts.has(n) ? src.slice(n.start, n.end) : keepNumber(n);
    if (inner2?.tells && n.type === "Literal" && /^(number|bigint|string|boolean)$/.test(typeof n.value)) return `${T}.lost(${src.slice(n.start, n.end)},${inner2.at})`;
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
        if (n.init && unseen.plain.has(n.id)) return splice2(n, [rep(n.init, bare4(n.init))]);
        return splice2(n, [rep(n.id, pattern(n.id)), ...n.init ? [rep(n.init, gen(n.init))] : []]);
      case "ReturnStatement":
        if (gives && n.argument) return semi(splice2(n, [rep(n.argument, `${T}.give(${gives === "plain" ? 0 : T + "g"},${gen(n.argument)})`)]));
        if (maker && n.argument && !OBJECTS.test(n.argument.type) && !(n.argument.type === "Literal" && !byNode.has(n.argument))) {
          const t = temp();
          return semi(splice2(n, [rep(n.argument, `(${t}=${gen(n.argument)},new.target?${T}.u(${t}):${t})`)]));
        }
      // falls through
      case "ThrowStatement":
        return semi(generic(n));
      case "PropertyDefinition":
        return semi(splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], ...n.value ? [rep(n.value, owned(n))] : []]));
      case "MethodDefinition":
        if (n.kind !== "constructor") plainMethods.add(n.value);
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
        if (n.method || n.kind !== "init") plainMethods.add(n.value);
        return splice2(n, [...n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : [], rep(n.value, !n.computed && !n.method && (n.key.name ?? n.key.value) === "__proto__" ? `${T}.u(${gen(n.value)})` : owned(n))]);
      }
      case "ObjectExpression": {
        const ids2 = [], more3 = [], from2 = (text2) => {
          if (!named2) return text2;
          const t = temp();
          more3.push(t);
          return `${t}=${text2}`;
        };
        const text = splice2(n, n.properties.map((p) => {
          if (p.type === "SpreadElement") return rep(p, `...${T}.u(${from2(gen(p.argument))})`);
          if (nameIds.has(p.key)) ids2.push(nameIds.get(p.key));
          return rep(p, p.computed ? splice2(p, [rep(p.key, `${T}.u(${from2(gen(p.key))})`), rep(p.value, gen(p.value))]) : gen(p));
        }));
        return named2 && (ids2.length || more3.length) ? `${T}.O(${text},[${ids2}],[${more3}])` : text;
      }
      case "SequenceExpression":
        return `(${generic(n)})`;
      case "TemplateLiteral":
        if (alien) return `${T}.X(${T}.tmpl${splice2(n, n.expressions.map((e) => rep(e, "0")))},[${n.expressions.map(gen).join(",")}])`;
        return `${T}.T([${n.quasis.map((q) => byNode.get(q).id)}],[${n.expressions.map(gen).join(",")}])`;
      case "TaggedTemplateExpression":
        if (n.tag.type !== "MemberExpression" || !native3(n.tag)) {
          const q = n.quasi, m = n.tag.type === "MemberExpression";
          if (alien) return `${T}.call${m ? "m" : ""}(${m ? gen(n.tag.object) + "," + key(n.tag) : gen(n.tag)},[${T}.tmpl${splice2(q, q.expressions.map((e) => rep(e, "0")))}${q.expressions.map((e) => "," + gen(e)).join("")}],${site3(n)})`;
          return `${T}.tag${m ? "m" : ""}(${m ? gen(n.tag.object) + "," + key(n.tag) : gen(n.tag)},[${q.quasis.map((e) => byNode.get(e).id)}],${JSON.stringify(q.quasis.map((e) => e.value.raw))},${args(q.expressions)},${site3(n)})`;
        }
        return splice2(n, [rep(n.tag, gen(n.tag)), ...n.quasi.expressions.map((e) => rep(e, `${T}.u(${gen(e)})`))]);
      case "BinaryExpression":
        if (n.left.type === "PrivateIdentifier") return splice2(n, [rep(n.right, gen(n.right))]);
        if (!explain && RANK3.test(n.operator)) return bare4(n);
        if (!explain && SUM3.test(n.operator) && (known4(n.left) || known4(n.right))) return `${T}.sure(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)})`;
        if (fuses(n.operator, n.right)) return `${T}.F(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right.left)},${gen(n.right.right)})`;
        return `${T}.B(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)}${COMPARES.test(n.operator) ? mark2(n) : sum3(n)})`;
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
          if (named2 && a.type === "MemberExpression" && !native3(a)) {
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
        return assign2(n);
      case "MemberExpression":
        if (native3(n)) return splice2(n, [...n.object.type === "Super" ? [] : [rep(n.object, gen(n.object))], ...n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : []]);
        {
          const [o, k] = spot5(n);
          return `${T}.get(${o},${k}${member7(n)})`;
        }
      case "ChainExpression":
        return chain(n.expression);
      case "CallExpression": {
        const c = n.callee;
        if (direct(n)) return evaluate(n);
        if (c.type === "MemberExpression" && c.object.type === "Super") return `${T}.sup(${gen(c)},this,${args(n.arguments)},${site3(n)})`;
        if (c.type === "Super" && n.arguments.length) {
          const t = temp();
          return `${T}.built(super(...(${t}=${T}.base(${parent},${args(n.arguments)}))),${t})`;
        }
        if (c.type === "Super" || c.type === "MemberExpression" && native3(c))
          return splice2(n, [...c.type === "Super" ? [] : [rep(c, gen(c))], ...c.type === "Super" && n.arguments.length ? [[n.arguments[0].start, n.arguments[n.arguments.length - 1].end, `...${T}.sa(${args(n.arguments)})`]] : n.arguments.map((a) => rep(a, gen(a)))]);
        if (unseen.straight.has(n)) {
          const text = `(${T}.on(),${splice2(n, n.arguments.map((a) => rep(a, gen(a))))})`;
          site3(n);
          return text;
        }
        if (c.type === "MemberExpression") return method2(gen(c.object), key(c), n);
        return `${T}.call(${gen(c)},${args(n.arguments)},${site3(n)})`;
      }
      case "NewExpression":
        return `${T}.new(${gen(n.callee)},${args(n.arguments)},${site3(n.callee)}${mark2(n)})`;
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
        if (fixed2 && n.init?.type === "VariableDeclaration" && n.update) {
          for (const d of n.init.declarations) if (d.init && isNum(d.init)) starts.add(d.init);
        }
        const r = [];
        if (n.init) r.push(rep(n.init, n.init.type === "VariableDeclaration" ? gen(n.init).replace(/;$/, "") : gen(n.init)));
        if (n.test) r.push(rep(n.test, test(n.test)));
        if (n.update) r.push(rep(n.update, n.update.type === "UpdateExpression" && n.update.argument.type === "Identifier" ? update(n.update, true) : gen(n.update)));
        return loop(n, r);
      }
      case "ForOfStatement":
      case "ForInStatement": {
        const v = n.left.type === "VariableDeclaration" ? n.left.declarations[0] : null, id3 = v ? v.id : n.left;
        if (n.type === "ForInStatement" && id3.type === "Identifier" && !v?.init) {
          const k = T + "k" + ++tempN, o = temp(), name = `${T}.nm(${o},${k})`;
          return splice2(n, [rep(n.left, `const ${k}`), rep(n.right, `${o}=${T}.u(${gen(n.right)})`), rep(n.body, `{${tick()}${v ? n.left.kind + " " : valued ? `const ${T}y=` : ""}${id3.name}=${explain ? `${T}.name(${name}${mark2(n.right)})` : name};${gen(n.body)}}`)]);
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
    const k = n.computed ? src.slice(n.key.start, n.key.end) : n.key.name ?? n.key.value, f = FN9.has(n.value.type);
    if (k === "Symbol.toStringTag" && n.computed) {
      if (!f) return `${T}.u(${gen(n.value)})`;
      if (n.kind === "get") special = "plain";
    } else if (f && PRIMS.test(k) && n.kind !== "get" && n.kind !== "set") special = "asked";
    return gen(n.value);
  }
  function secret(m) {
    const name = ".#" + m.property.name;
    if (/^(ThisExpression|Identifier)$/.test(m.object.type)) return [gen(m.object) + name, gen(m.object) + name];
    const t = temp();
    return [`(${t}=${gen(m.object)})${name}`, t + name];
  }
  function update(n, discard) {
    const d = n.operator === "++" ? 1 : -1, a = n.argument, inc = once2.has(n) ? "once" : "inc";
    if (unseen.plain.has(a)) return src.slice(n.start, n.end);
    if (a.type === "Identifier") {
      if (n.prefix || discard) return `(${a.name}=${T}.${inc}(${a.name},${d}${mark2(n)}))`;
      const t = temp();
      return `(${t}=${T}.num(${a.name}),${a.name}=${T}.${inc}(${t},${d}${mark2(n)}),${t})`;
    }
    if (native3(a)) {
      if (a.object.type === "Super") return splice2(n, [rep(a, gen(a))]);
      const [on, name] = secret(a), t = temp();
      return n.prefix || discard ? `(${on}=${T}.${inc}(${name},${d}${mark2(n)}))` : `(${t}=${T}.num(${on}),${name}=${T}.${inc}(${t},${d}${mark2(n)}),${t})`;
    }
    return `${T}.upd(${gen(a.object)},${key(a)},${d},${n.prefix},${site3(n)}${mark2(n)})`;
  }
  function assign2(n) {
    const { left: left2, right, operator: op2 } = n;
    const member8 = left2.type === "MemberExpression";
    if (unseen.plain.has(left2)) return `(${left2.name}${op2}${bare4(right)})`;
    if (op2 === "=") {
      if (member8 && !native3(left2)) {
        const [o, k] = spot5(left2);
        return `${T}.set(${o},${k},${member8 && FN9.has(right.type) && PRIMS.test(src.slice(left2.property.start, left2.property.end)) ? (special = "asked", gen(right)) : gen(right)},${site3(n)})`;
      }
      return `(${splice2(n, [rep(left2, member8 ? gen(left2) : pattern(left2)), rep(right, gen(right))])})`;
    }
    const bin = op2.slice(0, -1), logical = bin === "&&" || bin === "||" || bin === "??";
    if (!member8 || native3(left2)) {
      const [on, L] = !member8 ? [left2.name, left2.name] : left2.object.type === "Super" ? [gen(left2), gen(left2)] : secret(left2);
      if (!logical && fuses(bin, right)) return `(${on}=${T}.F(${JSON.stringify(bin)},${L},${gen(right.left)},${gen(right.right)}))`;
      if (!logical) return `(${on}=${T}.B(${JSON.stringify(bin)},${L},${gen(right)}${sum3(n)}))`;
      if (on !== L) {
        const set4 = `(${L}=${gen(right)})`;
        return bin === "&&" ? `(${T}.t(${on})?${set4}:${L})` : bin === "||" ? `(${T}.t(${on})?${L}:${set4})` : `(${on}!=null?${L}:${set4})`;
      }
      const set3 = `(${L}=${gen(right)})`;
      return bin === "&&" ? `(${T}.t(${L})?${set3}:${L})` : bin === "||" ? `(${T}.t(${L})?${L}:${set3})` : `(${L}!=null?${L}:${set3})`;
    }
    const ref2 = `${T}.ref(${gen(left2.object)},${key(left2)})`;
    if (!logical) return `${T}.opset(${ref2},${JSON.stringify(bin)},${gen(right)},${site3(n)}${mark2(n)})`;
    const t = temp(), set2 = `${T}.set(${t}.o,${t}.k,${gen(right)},${site3(n)})`;
    return bin === "&&" ? `(${T}.t((${t}=${ref2}).v)?${set2}:${t}.v)` : bin === "||" ? `(${T}.t((${t}=${ref2}).v)?${t}.v:${set2})` : `((${t}=${ref2}).v!=null?${t}.v:${set2})`;
  }
  const api = {
    T,
    g: gen,
    u: (n) => `${T}.u(${gen(n)})`,
    type: (n) => `${T}.type(${gen(n)})`,
    plus: (a, b) => `${T}.B("+",${a},${b})`,
    slice: (a, b) => src.slice(a, b),
    call: (f, a, n) => `${T}.call(${f},[${a.join(",")}],${site3(n)})`,
    callm: (o, k, a, n) => `${T}.callm(${o},${JSON.stringify(k)},[${a.join(",")}],${site3(n)})`,
    /** The statements of one file, and the names it needs for itself. */
    body(m, sharp, more3 = () => "") {
      const was = [temps, strict];
      temps = [];
      strict = sharp || m.body.some((s) => s.directive === "use strict");
      try {
        const code2 = splice2(m, m.body.map((s) => rep(s, gen(s) + more3(s))), m.start, m.end);
        return { code: code2, decl: decl(temps) };
      } finally {
        [temps, strict] = was;
      }
    }
  };
  if (unit3) {
    const code2 = unit3.emit(api);
    return { name: T, temps: tempN, code: code2, lits, sites, marks, ast, home: here, named: named2 };
  }
  const dirs = ast.body.filter((s) => s.directive);
  const body = given3 ? given3.regions.map((r) => (r.pre ?? "") + splice2(ast, r.list.map((s) => rep(s, gen(s))), r.s, r.e) + (r.post ?? "")).join(given3.join) : splice2(ast, ast.body.map((s) => rep(s, gen(s))), 0, src.length);
  const names5 = page === null ? "" : lend(ast, [page, ...lits.filter((l) => typeof l.value === "string").map((l) => l.value)], T + ".lend");
  return { name: T, temps: tempN, code: (own8 ? '"use strict";' : "") + decl(temps) + names5 + body.replace(/^#!/, "//"), lits, sites, marks, ast, home: here };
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
  const seen2 = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map(), stack = [...roots];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (n.t === "lit") out.set(n.id, n);
    stack.push(...kids(n));
  }
  return { out, size: seen2.size };
}
function cuts(gaps, fixed2, text) {
  const n = gaps.length, head = fixed2[0], tail = fixed2[n], stop = text.length - tail.length, ways = [];
  if (!text.startsWith(head) || !text.endsWith(tail) || stop < head.length) return ways;
  let at3 = head.length;
  for (let i2 = 1; i2 < n; i2++) {
    at3 = text.indexOf(fixed2[i2], at3);
    if (at3 < 0) return ways;
    at3 += fixed2[i2].length;
  }
  if (at3 > stop) return ways;
  let steps = 0;
  const got = new Array(n), said = /* @__PURE__ */ new Map(), stack = [], ends = (i2, from2) => {
    if (i2 === n - 1) return [stop];
    const old = gaps[i2].v.length, was = said.get(gaps[i2].key), list3 = [];
    if (was !== void 0) return text.startsWith(fixed2[i2 + 1], from2 + was.length) ? [from2 + was.length] : [];
    for (let e = text.indexOf(fixed2[i2 + 1], from2); e >= 0 && e <= stop && list3.length < 12; e = text.indexOf(fixed2[i2 + 1], e + 1)) {
      list3.push(e);
      if (++steps > STEPS) break;
    }
    return list3.sort((a, b) => Math.abs(a - from2 - old) - Math.abs(b - from2 - old));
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
  const parts2 = pieces(root3), d = diff(root3.v, text), front2 = [], back = [];
  let at3 = 0;
  for (const p of parts2) {
    const a = at3, b = at3 += p.v.length;
    if (a <= d.s && b >= d.s) front2.push(p);
    if (a <= d.e && b >= d.e) back.push(p);
  }
  const one2 = literals(front2), two2 = literals(back).out, both2 = [...one2.out.values()].filter((l) => two2.has(l.id));
  if (!both2.length) return [];
  const most2 = Math.max(4, Math.min(200, WORK / literals([root3]).size | 0)), exact = [], maybe = [];
  for (const lit of both2.slice(0, most2)) {
    const word = typeof lit.v === "string", p = plan(root3, lit), gaps = [], fixed2 = [""];
    let moving = 0;
    for (const x of parts2) {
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
      g.fits = x.t !== "fmt" ? () => true : x.plain ? (w) => w !== "" && String(typeof x.num.v === "bigint" ? typedBig(w) : human(w)) === w : /* @__PURE__ */ ((seen3) => (w) => {
        if (!seen3.has(w)) seen3.set(w, readBack(x.f, w) !== null);
        return seen3.get(w);
      })(/* @__PURE__ */ new Map());
    }
    const works3 = (x) => p.run(x) === text, seen2 = /* @__PURE__ */ new Set();
    const add2 = (x, more3, far) => {
      if (x === null || x === void 0 || x === lit.v || seen2.has(x)) return;
      seen2.add(x);
      const goal = word ? { lit, text: x } : { leaf: lit, to: x, ...more3 };
      if (works3(x)) exact.push(goal);
      else maybe.push({ goal: { ...goal, guess: true }, far });
    };
    const only = parts2.filter((x) => p.isDep(x));
    if (word && only.every((x) => x === only[0] || x.t === "lit")) {
      const size2 = lit.v.length + (text.length - root3.v.length) / only.length;
      if (Number.isInteger(size2) && size2 >= 0 && text.startsWith(fixed2[0])) {
        const x = text.slice(fixed2[0].length, fixed2[0].length + size2);
        if (works3(x)) {
          add2(x);
          continue;
        }
      }
    }
    for (const way2 of cuts(gaps, fixed2, text)) {
      const ends = [...new Map(gaps.map((g, i2) => [g.key, { x: g.node, want: way2[i2] }])).values()].filter((e) => e.want !== e.x.v);
      const tries = [.../* @__PURE__ */ new Set([ends[0], ends[ends.length - 1], ends.reduce((a, b) => b && (!a || b.want.length > a.want.length) ? b : a, null)])].filter(Boolean);
      for (const { x, want } of tries) for (const g of textGoals(x, want)) {
        if (g.lit) {
          if (word && g.lit.id === lit.id) add2(g.text, null, depth(x, lit));
          continue;
        }
        for (const leaf of word ? leaves(g.num).filter((l) => l.t === "parse" && textSource(l.str)?.id === lit.id) : [lit]) {
          const change2 = (y2) => leaf === lit ? y2 : inside3(leaf, y2);
          let y = solveLeaf(g.num, leaf, g.target, g.accept, (y2) => works3(change2(y2)));
          if (y === null) y = solveLeaf(g.num, leaf, g.target, g.accept);
          if (y !== null && y !== leaf.v) add2(change2(y), { num: ends.map((e) => e.x.num).find((q) => q && unwritten(q)) || g.num, target: g.target, accept: () => false }, depth(x, lit));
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
var member6 = (n) => n.type === "MemberExpression";
var TEXT = /^(textContent|innerText|innerHTML)$/;
var LAYOUT = /^(pad(Start|End)|repeat|to(Fixed|Precision|String))$/;
var printing = (n) => n.type === "CallExpression" && member6(n.callee) && (n.callee.object.name === "console" || n.callee.object.name === "document" && /^write/.test(n.callee.property.name));
var words = (s) => /\p{L}{2}/u.test(s);
var inside4 = (a, b) => a.start >= b.start && a.end <= b.end;
var children2 = (n) => Object.values(n).flatMap((v) => Array.isArray(v) ? v : [v]).filter((c) => c && typeof c.type === "string");
var all2 = (n, f, out = []) => {
  if (f(n)) out.push(n);
  for (const c of children2(n)) all2(c, f, out);
  return out;
};
var spoken2 = (n) => all2(n, (x) => x.type === "Literal" && typeof x.value === "string" && words(x.value) || x.type === "TemplateElement" && words(x.value.cooked ?? "")).length > 0;
function beside2(ast, lit) {
  const path = [];
  for (let n = ast; n; ) {
    path.push(n);
    n = children2(n).find((c) => inside4(lit, c));
  }
  let i2 = path.length - 1, passed = false, at3 = null;
  if (path[i2].type !== "Literal" && path[i2].type !== "TemplateElement") return null;
  for (let child = path[i2--]; i2 >= 0 && !at3; child = path[i2--]) {
    const p = path[i2];
    if (printing(p)) at3 = p;
    else if (p.type === "AssignmentExpression") {
      if (p.right !== child || !member6(p.left) || !TEXT.test(p.left.property.name)) return null;
      at3 = p;
    } else if (p.type === "CallExpression") {
      if (p.callee !== child) passed = true;
    } else if (!/^(BinaryExpression|ConditionalExpression|LogicalExpression|TemplateLiteral|ArrayExpression|MemberExpression)$/.test(p.type)) return null;
  }
  if (!at3 || passed && !/[:\uff1a]\s*$/.test(lit.value)) return null;
  const k = path.findIndex((n) => n.type === "ExpressionStatement" && n.expression === at3), body = k > 0 && path[k - 1].body;
  const next3 = [];
  if (Array.isArray(body)) for (const s of body.slice(body.indexOf(path[k]) + 1, body.indexOf(path[k]) + 4)) {
    if (s.type === "ExpressionStatement" && printing(s.expression) && spoken2(s)) break;
    next3.push(s);
  }
  const home2 = path.slice(0, i2 + 1).findLast((n) => /Function(Declaration|Expression)$/.test(n.type)) || ast;
  return { at: at3, next: next3, home: home2 };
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
  const changed2 = numbers(from2, to), place3 = changed2?.length && beside2(ast, lit);
  if (!place3) return null;
  const { at: at3, next: next3, home: home2 } = place3, near2 = [at3, ...next3], names5 = new Set(all2(at3, (n) => n.type === "Identifier").map((n) => n.name));
  const made3 = all2(ast, (n) => n.type === "VariableDeclarator" && n.id.type === "Identifier" && names5.has(n.id.name) && !!n.init && !/^(Array|Object)Expression$/.test(n.init.type)).map((n) => n.init);
  const layout = new Set(near2.concat(made3).flatMap((r) => all2(r, (n) => n.type === "CallExpression" && member6(n.callee) && LAYOUT.test(n.callee.property.name))).flatMap((n) => n.arguments.map((a) => a.start)));
  const written7 = (n, where) => lits.find((l) => l !== lit && l.kind === "num" && Number(l.value) === n && !l.works && !layout.has(l.start) && !locked(l) && where.some((r) => inside4(l, r)));
  const upTo = (n, where) => where.flatMap((r) => all2(r, (x) => x.type === "BinaryExpression" && x.right.type === "Literal" && (x.operator === "<=" && x.right.value === n - 1 || x.operator === "<" && x.right.value === n + 1)))[0];
  for (const { s, was, now: now2, at: t } of changed2) {
    const word = around2(from2, s), then = around2(to, t);
    if (/^[\p{L}_$][\p{L}_$]+\d/u.test(word)) {
      const find2 = (w, where) => where.flatMap((r) => all2(r, (n2) => n2.type === "Identifier" && n2.name.includes(w)))[0], n = find2(word, near2);
      if (n) {
        if (!find2(then, near2)) return n;
        continue;
      }
      const own8 = (w) => all2(home2, (n2) => (n2.type === "Identifier" ? n2.name : n2.type === "Literal" ? n2.value : null) === w)[0], m = own8(word), l = m && lits.find((l2) => l2.kind === "str" && l2.start === m.start);
      if (m && !(l && locked(l)) && !own8(then)) return m;
    } else if (/^\d+([-/.:]\d+){2,}$/.test(word)) {
      const find2 = (w) => lits.find((l2) => l2 !== lit && l2.kind === "str" && l2.value === w && !locked(l2) && near2.some((r) => inside4(l2, r))), l = find2(word);
      if (l && !find2(then)) return l;
    } else {
      const n = Number(word.match(/^\d+(\.\d+)?/)?.[0]), m = Number(then.match(/^\d+(\.\d+)?/)?.[0]);
      if (!/^\d/.test(word) || Number.isNaN(n)) continue;
      const before2 = from2.slice(0, s), after = from2.slice(s + was.length);
      const bound = /[<>=\u2264\u2265]\s*$/.test(before2) || /^\s*(\.\.+|[-\u2013\u2014]|to\b)\s*\d/.test(after) || /\d\s*(\.\.+|[-\u2013\u2014]|to)\s*$/.test(before2);
      if (n < 10 && !bound && (n < 3 || !/^\s+\p{L}{2}/u.test(after))) continue;
      const where = n < 3 ? [at3] : n < 10 ? near2 : [...near2, ...made3], l = written7(n, where), last2 = !l && n >= 10 && upTo(n, near2);
      if (l && !written7(m, where)) return l;
      if (last2 && !written7(m, where) && !upTo(m, near2)) return last2;
      const other = Number(after.match(/^\s*(?:\.\.+|[-\u2013\u2014]|to\b)\s*(\d+)/)?.[1]), end = other >= 10 && changed2.length === 1 && written7(other, near2);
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
function rank(list3) {
  for (const c of list3) c.score = score(c);
  return list3.sort((a, b) => Math.abs(a.score - b.score) > 1e-9 ? a.score - b.score : Math.abs(light(b.from)) - Math.abs(light(a.from)) || a.start - b.start);
}

// src/told.js
var windows = /* @__PURE__ */ new WeakMap();
var { defineProperty, getOwnPropertyDescriptor: own5 } = Object;
var current2 = (G) => windows.get(G)?.clocks.at(-1)?.told;
var SIZES = {
  Element: "clientWidth clientHeight clientTop clientLeft scrollWidth scrollHeight scrollTop scrollLeft getBoundingClientRect getClientRects checkVisibility",
  HTMLElement: "offsetWidth offsetHeight offsetTop offsetLeft",
  SVGGraphicsElement: "getBBox getCTM getScreenCTM",
  SVGGeometryElement: "getTotalLength getPointAtLength",
  SVGTextContentElement: "getComputedTextLength getSubStringLength getNumberOfChars"
};
var front = (f, traps) => standFor(new Proxy(f, traps), f);
var swap = (o, k, how) => {
  const d = o && own5(o, k), part = typeof d?.get === "function" ? "get" : typeof d?.value === "function" ? "value" : null;
  if (!d?.configurable || !part) return () => {
  };
  const f = front(d[part], how);
  defineProperty(o, k, { ...d, [part]: f });
  return () => {
    if (own5(o, k)?.[part] === f) defineProperty(o, k, d);
  };
};
function hold(G, clock) {
  if (!G.document || !G.Element) return () => {
  };
  let w = windows.get(G);
  if (!w) {
    windows.set(G, w = { clocks: [], undo: [] });
    const put4 = (...a) => w.undo.push(swap(...a)), measured2 = (k) => ({ apply: (f, el, a) => {
      const get = () => Reflect.apply(f, el, a), t = el?.nodeType === 1 && current2(G);
      return t ? t.size(el, k + (a.length ? " " + a.join() : ""), get) : get();
    } });
    for (const k of ["ResizeObserver", "IntersectionObserver"]) put4(G, k, { construct: (Real, a, T) => {
      const t = typeof a[0] === "function" && current2(G);
      if (T === own5(G, k)?.value) T = Real;
      return t ? t.watch(Real, T, ...a) : Reflect.construct(Real, a, T);
    } });
    if (G.Animation) put4(G, "Animation", { construct: (Real, a, T) => {
      if (T === own5(G, "Animation")?.value) T = Real;
      const x = Reflect.construct(Real, a, T), t = current2(G);
      return t && (!a[0]?.target || t.minds(a[0].target)) ? t.still(x) : x;
    } });
    if (G.Animation) put4(G.Element.prototype, "animate", { apply: (f, el, a) => {
      const x = Reflect.apply(f, el, a), t = current2(G);
      return t?.minds(el) ? t.still(x) : x;
    } });
    for (const [on, all4] of Object.entries(SIZES)) for (const k of all4.split(" ")) put4(G[on]?.prototype, k, measured2(k));
    put4(G, "getComputedStyle", { apply: (f, self, a) => {
      const x = Reflect.apply(f, self, a), el = a[0], t = current2(G);
      return t ? t.look(el, x, a[1] ? " " + a[1] : "") : x;
    } });
  }
  w.clocks.push(clock);
  return () => {
    const i2 = w.clocks.indexOf(clock);
    if (i2 >= 0) w.clocks.splice(i2, 1);
    if (!w.clocks.length && windows.get(G) === w) {
      windows.delete(G);
      for (const f of w.undo) f();
    }
  };
}
var Told = class {
  #G;
  #clock;
  #log;
  #sizes;
  #at = 0;
  #seen = [];
  #heard = [];
  #new = false;
  #left = 30;
  #open = false;
  #still = /* @__PURE__ */ new Set();
  /** What this program was told: [{ step, who, entries: [[number of the element, entry]] }]. */
  log = [];
  /** What it measured: a kind of size and the way to the element -> all answers. */
  sizes = /* @__PURE__ */ new Map();
  /** Set when there was nobody to tell. */
  astray = false;
  constructor(G, clock, heard) {
    this.#G = G;
    this.#clock = clock;
    this.#log = heard?.log;
    this.#sizes = heard && new Map([...heard.sizes].map(([k, l]) => [k, l.values()]));
    this.done = hold(G, clock);
  }
  minds(el) {
    const { root: root3 } = this.#clock;
    return !el.isConnected || el.ownerDocument !== this.#G.document || !root3 || root3.contains(el);
  }
  /** The way to an element from the part of the page that the program fills. */
  #way(el) {
    const d = el.ownerDocument, { root: root3 } = this.#clock;
    let way2 = "";
    for (let n = el; n; n = n.parentNode) {
      if (n === root3 || n === d.body) return (n === root3 ? "root" : "body") + way2;
      if (n === d.documentElement) return "html" + way2;
      let i2 = 0;
      for (let p = n.previousElementSibling; p; p = p.previousElementSibling) i2++;
      way2 = ">" + i2 + n.localName + way2;
    }
    return "apart" + way2;
  }
  /** One measure of an element. */
  size(el, kind, get) {
    const away2 = el.ownerDocument !== this.#G.document;
    if (this.#open || (this.#log ? !away2 : !away2 && !this.minds(el) && !el.contains(this.#clock.root))) return get();
    const key = kind + " " + this.#way(el);
    if (this.#log) {
      const next3 = this.#sizes.get(key)?.next();
      return !next3 || next3.done ? get() : next3.value;
    }
    const v = get();
    if (!this.sizes.has(key)) this.sizes.set(key, []);
    this.sizes.get(key).push(v);
    return v;
  }
  /** The style that an element has in the end: every part that is asked for is a measure. */
  look(el, style, more3) {
    if (this.#open || el?.nodeType !== 1) return style;
    const part = (k, get) => this.size(el, k + " style" + more3, get);
    return new Proxy(style, {
      get: (t, k) => {
        const v = Reflect.get(t, k, t);
        return typeof k === "symbol" || k === "constructor" ? v : typeof v === "function" ? standFor((...a) => part(k + "(" + a.join() + ")", () => Reflect.apply(v, t, a)), v) : part(k, () => v);
      },
      set: (t, k, v) => Reflect.set(t, k, v, t)
    });
  }
  watch(Real, T, f, how) {
    const told2 = this, w = { n: this.#seen.length, f, self: null, targets: [] };
    this.#seen.push(w);
    const x = w.self = Reflect.construct(Real, [function(entries, self) {
      told2.#hear(w, entries, this, self);
    }, ...how === void 0 ? [] : [how]], T), { observe } = Real.prototype;
    defineProperty(x, "observe", { configurable: true, writable: true, value: standFor(function(el) {
      const r = Reflect.apply(observe, this, arguments);
      if (!told2.#open) {
        w.targets.push(el);
        told2.#new = true;
      }
      return r;
    }, observe) });
    return x;
  }
  #hear(w, entries, self, own8) {
    if (this.#open || this.#log) return Reflect.apply(w.f, self, [entries, own8]);
    this.#heard.push({ w, entries });
  }
  /** Is there anything left to tell at this step? */
  waits(step2) {
    return this.#log ? this.#at < this.#log.length && this.#log[this.#at].step <= step2 : this.#heard.length > 0;
  }
  /** Tell the program one thing. */
  tell(step2) {
    if (!this.#log) {
      const { w: w2, entries: entries2 } = this.#heard.shift();
      this.log.push({ step: step2, who: w2.n, entries: entries2.map((e) => [w2.targets.lastIndexOf(e.target), e]) });
      return void Reflect.apply(w2.f, w2.self, [entries2, w2.self]);
    }
    const { who, entries } = this.#log[this.#at++], w = this.#seen[who];
    if (!w || entries.some(([k]) => !w.targets[k])) {
      this.astray = true;
      return;
    }
    const list3 = entries.map(([k, e]) => new Proxy(e, { get: (t, p) => p === "target" ? w.targets[k] : Reflect.get(t, p, t) }));
    return void Reflect.apply(w.f, w.self, [list3, w.self]);
  }
  /** Something new is being watched: the browser looks at it when it draws the next time. */
  get draws() {
    return this.#new && !this.#log && this.#left > 0;
  }
  async drawn() {
    this.#new = false;
    this.#left--;
    const { G, real: real2 } = this.#clock;
    await new Promise((done) => {
      const t = real2.setTimeout.call(G, done, 100);
      real2.requestAnimationFrame.call(G, () => real2.setTimeout.call(G, () => {
        G.clearTimeout(t);
        done();
      }, 0));
    });
  }
  /** Hold this animation. It says the time of the clock, and ends when that has come. */
  still(a) {
    const G = this.#G, clock = this.#clock, P2 = own5(G, "Animation").value.prototype, real2 = (k) => own5(P2, k), speed = real2("playbackRate"), time2 = real2("currentTime"), all4 = this.#still, on = (k) => (...x) => Reflect.apply(P2[k], a, x);
    if (!speed?.set || !time2?.set || !P2.finish) return a;
    const idle = a.playState === "idle", muted = { finish: 0, cancel: 0 };
    let rate = a.playbackRate, from2 = clock.now(), base = idle ? null : 0, going = !idle, timer = 0;
    const end = Number(a.effect?.getComputedTiming().endTime);
    if (!(end >= 0)) return a;
    const now2 = () => {
      if (base === null || !going) return base;
      const t = base + (clock.now() - from2) * rate;
      return rate > 0 ? Math.min(t, end) : Math.max(t, 0);
    }, set2 = (v) => {
      base = v;
      from2 = clock.now();
      plan2();
    };
    for (const k of ["finish", "cancel"]) a.addEventListener(k, (e) => {
      if (e.isTrusted && muted[k]) {
        muted[k]--;
        e.stopImmediatePropagation();
      }
    });
    const say = (k) => {
      muted[k]++;
      clock.soon(() => a.dispatchEvent(new G.AnimationPlaybackEvent(k, { currentTime: k === "finish" ? time2.get.call(a) : null })));
    };
    const plan2 = () => {
      clock.never(timer);
      timer = 0;
      const ms = going && base !== null && rate ? (rate > 0 ? end - now2() : now2()) / Math.abs(rate) : Infinity;
      if (ms < Infinity) timer = clock.soon(finish2, ms);
    };
    const free = () => {
      all4.delete(mine);
      clock.never(timer);
      timer = 0;
      for (const k of Object.keys(shown3)) delete a[k];
      speed.set.call(a, rate);
    };
    const finish2 = () => {
      free();
      on("finish")();
      say("finish");
      defineProperty(a, "play", { configurable: true, writable: true, value: again2 });
    };
    const again2 = () => {
      delete a.play;
      on("play")();
      if (!this.#open) {
        base = rate < 0 ? end : 0;
        from2 = clock.now();
        going = true;
        hold2();
      }
    };
    const shown3 = {
      currentTime: { get: now2, set: (v) => set2(v === null ? null : Number(v)) },
      playbackRate: { get: () => rate, set: (v) => {
        const t = now2();
        rate = Number(v);
        set2(t);
      } },
      startTime: { get: () => going && base !== null && rate ? from2 - base / rate : null, set: (v) => {
        real2("startTime").set.call(a, v);
        if (v === null) {
          going = false;
          set2(now2());
        } else {
          going = true;
          set2((clock.now() - Number(v)) * rate);
        }
      } },
      ready: { get: () => Promise.resolve(a) },
      play: { value: () => {
        on("play")();
        const t = now2();
        going = true;
        set2(t === null || rate > 0 && t >= end ? 0 : rate < 0 && t <= 0 ? end : t);
      } },
      pause: { value: () => {
        on("pause")();
        const t = now2() ?? 0;
        going = false;
        set2(t);
      } },
      finish: { value: () => {
        if (!rate || rate > 0 && end === Infinity) {
          free();
          return on("finish")();
        }
        finish2();
      } },
      cancel: { value: () => {
        const was = a.playState;
        free();
        on("cancel")();
        if (was !== "idle") say("cancel");
      } }
    };
    const mine = { open: () => {
      const t = now2(), paused = !going && t !== null;
      free();
      try {
        if (t !== null) time2.set.call(a, t);
        if (paused) on("pause")();
      } catch {
      }
    } };
    const hold2 = () => {
      speed.set.call(a, 0);
      for (const k in shown3) defineProperty(a, k, { configurable: true, enumerable: true, ..."value" in shown3[k] && { writable: true }, ...shown3[k] });
      all4.add(mine);
      plan2();
    };
    hold2();
    return a;
  }
  /** From now on it is up to the browser. What it said meanwhile is passed on, unless the program is `over`. */
  open(over) {
    if (this.#open) return;
    this.#open = true;
    this.done();
    for (const a of [...this.#still]) try {
      a.open();
    } catch {
    }
    if (!over) for (const { w, entries } of this.#heard.splice(0)) Reflect.apply(w.f, w.self, [entries, w.self]);
  }
};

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
  /** `root` is the part of the page that the program fills; `heard` is what another program heard from the browser on its clock (see told.js).
   *  `plain`: for a program that knows nothing of this clock, and may ask the window for its timers. */
  constructor(G, { root: root3, heard, plain: plain2 } = {}) {
    this.G = G;
    this.root = root3;
    this.plain = plain2;
    this.web = !!G.document;
    this.real = Object.fromEntries(TIMERS.map((k) => [k, G[k]]));
    for (const k of TIMERS) if (G[k]) this[k] = (f, ...a) => this.#add(k, f, a);
    for (const k of CLEAR) if (G[k]) this[k] = (id3) => this.#clear(id3);
    const p = G.performance;
    if (p) this.performance = new Proxy(p, { get: (t, k) => k === "now" ? () => this.now() : typeof t[k] === "function" ? t[k].bind(t) : t[k] });
    this.told = new Told(G, this, heard);
  }
  now() {
    return this.#t + (this.#real === null ? 0 : Date.now() - this.#real);
  }
  #add(kind, f, a) {
    if (typeof f !== "function") return this.real[kind].call(this.G, f, ...a);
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
  /** For something of the browser's own that ends in `ms`. */
  soon(f, ms = 0) {
    const e = { id: ++this.#n, kind: "", f, args: [], depth: 1, ms };
    this.#put(e);
    return e.id;
  }
  never(id3) {
    this.#clear(id3);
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
  #clear(id3) {
    id3 = this.#ids.get(id3) ?? Number(id3);
    const e = this.#list.find((x) => x.id === id3) || (this.#now?.id === id3 ? this.#now : null);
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
  /** Run `f`, and until it is done, the timers of the window are those of this clock. */
  lend(f) {
    if (!this.plain || !this.web) return f();
    const { G } = this, back = [...TIMERS, ...CLEAR].filter((k) => typeof G[k] === "function").map((k) => {
      const d = Object.getOwnPropertyDescriptor(G, k);
      try {
        Object.defineProperty(G, k, { configurable: true, enumerable: true, writable: true, value: this[k] });
      } catch {
        return () => {
        };
      }
      return () => {
        if (d) Object.defineProperty(G, k, d);
        else delete G[k];
      };
    });
    try {
      return f();
    } finally {
      back.forEach((b) => b());
    }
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
      const id3 = G.requestAnimationFrame(() => this.#fire(e));
      e.stop = () => G.cancelAnimationFrame(id3);
    } else {
      const id3 = G.setTimeout(() => this.#fire(e), Math.max(e.due - this.now(), 0));
      e.stop = () => G.clearTimeout(id3);
    }
  }
  /** The check is over: from here on, time is real. */
  release() {
    if (this.#real === null && !this.stopped) {
      this.#real = Date.now();
      for (const e of this.#list) this.#start(e);
      this.told.open();
    }
  }
  stop() {
    this.stopped = true;
    this.told.open(true);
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
      for (let i2 = 0; i2 < 6 && !clock.waiting && !node; i2++) await hop();
      if (signal?.stopped || clock.stopped) throw new Halt("stopped");
      const { told: told2 } = clock, more3 = told2.waits(n);
      if (!more3 && told2.draws) {
        await told2.drawn();
        continue;
      }
      if (!more3 && !clock.waiting || n >= steps) break;
      if (past(until2)) {
        if (strict) throw new Halt("slow");
        break;
      }
      if (!more3) n++;
      try {
        clock.lend(() => more3 ? told2.tell(n) : clock.step());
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
var APART = /^(document|localStorage|sessionStorage)$/;
var asks = (n) => {
  const k = n.type === "MemberExpression" && (n.computed ? n.property.type === "Literal" && n.property.value : n.property.name);
  return typeof k === "string" && APART.test(k) ? k : null;
};
var takes2 = (p) => p.type === "ObjectPattern" && p.properties.some((q) => !q.computed && APART.test(q.key?.name ?? q.key?.value));
var VIEW = { one: "__one$", win: "__win$" };
var views = (G, env) => {
  const one2 = (o, k) => o === G && env[k] !== void 0 && APART.test(k) ? env[k] : o?.[k];
  return { [VIEW.one]: one2, [VIEW.win]: (o) => o === G ? new Proxy({}, { get: (t, k) => one2(G, k), has: (t, k) => k in G }) : o };
};
function ownTimers(source2, ast, which2 = NAMES) {
  const made3 = /* @__PURE__ */ new Set(), at3 = [], back = [], ask = [], split3 = [], docs = which2.includes("document"), viewed = (n) => n.type === "MemberExpression" && !n.computed && n.property.name === "document" && n.object.type === "MemberExpression" && !n.object.computed && n.object.property.name === "defaultView", names5 = (n) => {
    if (!n) return;
    if (n.type === "Identifier") made3.add(n.name);
    each(n, names5);
  };
  const set2 = /* @__PURE__ */ new Set(), own8 = /* @__PURE__ */ new Set();
  const each = (n, f) => {
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") f(c);
    }
  };
  (function walk3(n) {
    if (n.type === "VariableDeclarator") names5(n.id);
    if (/Function|^Class/.test(n.type)) {
      names5(n.id);
      n.params?.forEach(names5);
    }
    if (n.type === "CatchClause") names5(n.param);
    if (n.type === "MemberExpression" && !n.computed && n.object.type === "Identifier" && /^(window|self|globalThis)$/.test(n.object.name) && which2.includes(n.property.name)) at3.push(n);
    if (docs && viewed(n)) back.push(n);
    else if (docs && asks(n)) ask.push(n);
    if (n.type === "AssignmentExpression" || n.type === "UpdateExpression" || n.type === "UnaryExpression" && n.operator === "delete") set2.add(n.left ?? n.argument);
    const [to, from2] = n.type === "VariableDeclarator" ? [n.id, n.init] : n.type === "AssignmentExpression" ? [n.left, n.right] : [];
    if (docs && from2 && takes2(to)) split3.push(from2);
    each(n, walk3);
  })(ast);
  const cuts3 = back.map((n) => [n.object.object.end, n.end, ""]), dot = (n) => source2.lastIndexOf(n.optional ? "?." : n.computed ? "[" : ".", n.property.start);
  for (const n of at3) if (!made3.has(n.object.name) && !made3.has(n.property.name)) {
    cuts3.push([n.start, n.end, n.property.name]);
    own8.add(n);
  }
  for (const n of ask) if (!own8.has(n) && !set2.has(n)) cuts3.push([n.start, n.start, VIEW.one + "("], [dot(n), n.end, `,"${asks(n)}")`]);
  for (const n of split3) cuts3.push([n.start, n.start, VIEW.win + "(("], [n.end, n.end, "))"]);
  let out = source2;
  for (const [s, e, text] of cuts3.sort((a, b) => b[0] - a[0] || b[1] - a[1])) out = out.slice(0, s) + text + out.slice(e);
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
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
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
  let at3 = 0;
  for (const p of flat(n)) {
    const a = at3, b = at3 += p.v.length;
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
var fixed = (off3) => ({
  of: (t) => {
    const d = new Date(t + off3);
    return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds()];
  },
  to: (f) => {
    const d = /* @__PURE__ */ new Date(0);
    d.setUTCFullYear(f[0], f[1], f[2]);
    d.setUTCHours(...f.slice(3));
    return d.getUTCMonth() === f[1] && d.getUTCDate() === f[2] ? +d - off3 : NaN;
  }
});
var utc = fixed(0);
var ZONES = [local, utc];
var upto = (a, b) => Array.from({ length: b - a + 1 }, (_, i2) => a + i2);
var uniq = (l) => [...new Set(l)];
function moments(t0, test, want) {
  const seen2 = /* @__PURE__ */ new Set(), hits = [];
  let left2 = 9e3;
  const near2 = (list3) => {
    list3 = uniq(list3).filter((t) => Number.isFinite(t) && t !== t0 && !seen2.has(t)).sort((a, b) => Math.abs(a - t0) - Math.abs(b - t0));
    for (const t of list3) {
      if (left2-- < 0) return;
      seen2.add(t);
      if (test(t)) {
        hits.push(t);
        return;
      }
    }
  };
  const nums = uniq((want.match(/\d+/g) || []).flatMap((s) => s.length === 8 ? [s.slice(0, 4), s.slice(4, 6), s.slice(6)] : s.length === 6 ? [s, s.slice(0, 2), s.slice(2, 4), s.slice(4)] : [s]).map(Number));
  const within5 = (a, b) => nums.filter((n) => n >= a && n <= b);
  const one2 = (f, i2, l) => l.map((x) => f.map((y, j) => j === i2 ? x : y));
  const all4 = (f, choices) => choices.reduce((rows, l, i2) => l ? rows.flatMap((r) => one2(r, i2, uniq([f[i2], ...l]))) : rows, [f]);
  const years = (f) => [...within5(1e3, 9999), ...within5(0, 99).flatMap((n) => [1900 + n, 2e3 + n]), f[0] - 1, f[0] + 1];
  const hours = [0, 12, ...within5(0, 23), ...within5(1, 11).map((n) => n + 12)], sixty = within5(0, 59);
  const stages = [
    (f) => [[1, upto(0, 11)], [2, upto(1, 31)], [3, upto(0, 23)], [4, upto(0, 59)], [5, upto(0, 59)], [6, within5(0, 999)], [0, [...years(f), ...upto(f[0] - 150, f[0] + 150)]]].flatMap(([i2, l]) => one2(f, i2, l)),
    (f) => all4(f, [years(f), upto(0, 11), within5(1, 31)]),
    (f) => all4(f, [, , , hours, sixty, sixty]),
    (f) => {
      const rows = all4(f, [within5(1e3, 9999), /[^\W\d_]{3}/.test(want) ? upto(0, 11) : within5(1, 12).map((n) => n - 1), within5(1, 31), hours, sixty]);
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
var like2 = (w, name) => {
  const x = w.length <= 3 ? name.slice(0, 3) : w.length === 4 && name !== "June" && name !== "July" && !MONTHS.includes(w) ? name.slice(0, 4) : name;
  return w === w.toUpperCase() ? x.toUpperCase() : w === w.toLowerCase() ? x.toLowerCase() : x;
};
var which = (list3, w) => w.length < 3 ? -1 : list3.findIndex((n) => n.toLowerCase().startsWith(w.toLowerCase()));
function respell3(s, to) {
  const from2 = Date.parse(s), zone = s.match(/([+-])(\d\d?):?(\d\d)$/), end = zone && /\d:\d/.test(s.slice(0, zone.index)) ? zone.index : s.length;
  const off3 = end < s.length ? (zone[1] === "-" ? -1 : 1) * (zone[2] * 60 + +zone[3]) * 6e4 : null;
  const head = s.slice(0, end), padded = /^\d{4}-\d\d\b/.test(s) || /(^|\D)0\d(\D|$)/.test(s);
  for (const z of off3 === null ? ZONES : [fixed(off3)]) {
    const a = z.of(from2), b = z.of(to), day = new Date(Date.UTC(b[0], b[1], b[2])).getUTCDay(), bits4 = head.split(/(\d+|[A-Za-z]+)/);
    const half = (h) => (h + 11) % 12 + 1;
    const ways = bits4.map((w, i2) => {
      if (!(i2 % 2)) return [w];
      if (/\D/.test(w)) {
        if (which(MONTHS, w) === a[1]) return [like2(w, MONTHS[b[1]])];
        if (which(WEEK, w) >= 0) return [like2(w, WEEK[day])];
        if (/^[ap]m$/i.test(w)) return [w[0] === w[0].toUpperCase() ? (b[3] < 12 ? "A" : "P") + w[1] : (b[3] < 12 ? "a" : "p") + w[1]];
        return [w];
      }
      const n = +w, put4 = (x) => padded && w.length > 1 ? String(x).padStart(w.length, "0") : String(x), out = [];
      if (n === a[0] && w.length > 2) out.push(String(b[0]).padStart(4, "0"));
      if (w.length < 3) {
        for (const [x, y] of [[a[1] + 1, b[1] + 1], [a[2], b[2]], [a[3], b[3]], [half(a[3]), half(b[3])], [a[4], b[4]], [a[5], b[5]]]) if (n === x) out.push(put4(y));
      }
      if (w.length === 2 && n === a[0] % 100) out.push(put4(b[0] % 100), String(b[0]));
      if (w.length === 3 && n === a[6]) out.push(String(b[6]).padStart(3, "0"));
      return uniq([...out, w]);
    });
    if (ways.reduce((n, l) => n * l.length, 1) > 4e3) continue;
    for (const l of ways.reduce((rows, l2) => rows.flatMap((r) => l2.map((x) => r + x)), [""])) if (Date.parse(l + s.slice(end)) === to) return l + s.slice(end);
  }
  const short4 = s.match(/^(.*?\d:\d\d)(?![\d:])/s), sec = new Date(to).getUTCSeconds();
  if (short4 && sec && to % 1e3 === 0) {
    const at3 = short4[1].length, l = respell3(s, to - sec * 1e3) ?? (from2 === to - sec * 1e3 ? s : null), m = l?.match(/^(.*?\d:\d\d)(?![\d:])/s);
    if (at3 && m) {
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
function* written5(T, t, test) {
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
  const parts2 = touched(n, want), today = parts2.filter((p) => clocked(p, clock));
  if (today.length) return today.map((num2) => ({ num: num2 }));
  if (!parts2.some((p) => reads(p).size)) return null;
  const found = wanted(n, want), at3 = found.map(({ T, t, test }) => ({ num: T, target: t, accept: (x) => x === t, test }));
  const near2 = at3.map((g) => ({ ...g, accept: (x) => Math.abs(x - g.target) < 31 * 864e5 && g.test(x) }));
  const goals = [...at3.map((g) => ({ ...g, whole: true })), ...near2.map((g) => ({ ...g, whole: true })), ...near2];
  for (const { T, t, test } of found) goals.push(...written5(T, t, test));
  if (goals.length) return goals;
  return (typeof n.v === "number" ? [{ num: n, target: want, accept: (x) => x === want }] : textGoals(n, want)).filter((g) => g.lit || reads(g.num).size !== 1);
}

// src/datewhy.js
var bits2 = (s) => String(s).split(/(\d+|\p{L}+)/u);
var digits3 = (s) => /^\d+$/.test(s);
var alike2 = (a, b) => digits3(a) && digits3(b) ? +a === +b : a.toLowerCase() === b.toLowerCase();
var UNITS = ["year", "month", "day of the month", "hour", "minutes", "seconds", "milliseconds"];
function meant(T, p, was, want) {
  const a = bits2(was), w = bits2(want);
  if (a.length !== w.length || a.some((x, i2) => !(i2 % 2) && x !== w[i2])) return null;
  const typed = (i2) => !alike2(a[i2], w[i2]);
  if (!a.some((_, i2) => i2 % 2 && typed(i2))) return String(was) === want ? null : { reads: String(was), same: true };
  const words4 = a.every((x, i2) => !(i2 % 2) || !typed(i2) || !digits3(w[i2]) && !digits3(x)), month = a.map((x, i2) => i2 % 2 === 1 && !digits3(x) && !typed(i2) && unit(T, p, was, i2)?.k === 1);
  const loose2 = words4 ? () => true : (i2) => !digits3(a[i2]) && !month[i2];
  const fits = (v) => {
    if (v === void 0) return false;
    const b = bits2(v);
    return b.length === w.length && b.every((x, i2) => !(i2 % 2) || alike2(x, w[i2]) || !typed(i2) && loose2(i2));
  };
  const t = moments(T.v, (t2) => fits(p.run(t2)), want)[0];
  return t === void 0 ? null : { reads: String(p.run(t)), others: bits2(p.run(t)).some((x, i2) => i2 % 2 && !typed(i2) && !alike2(x, a[i2])) };
}
function unit(T, p, was, i2) {
  const a = bits2(was)[i2], n = +a, hits = [];
  for (const z of ZONES) {
    const f = z.of(T.v);
    for (let k = 0; k < 7; k++) for (const d of k === 3 ? [1, -1, 12, -12] : [1, -1, 2, -2]) {
      const t = z.to(f.map((x, j) => j === k ? x + d : x)), b = Number.isFinite(t) && t !== T.v && z.of(t).every((x, j) => j === k || x === f[j]) ? bits2(p.run(t))[i2] : void 0;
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
  const a = bits2(was), w = bits2(want), like3 = `A date is always written like \u201C${near(s, c)}\u201D here.`;
  if (a.length !== w.length) return like3;
  let day = 0;
  for (let i2 = 1; i2 < a.length; i2 += 2) if (!alike2(a[i2], w[i2])) {
    const x = unit(T, p, was, i2);
    if (!x) return `The \u201C${a[i2]}\u201D is not the day, the month or any other part of the date itself, so a new date can\u2019t change it.`;
    if (!digits3(a[i2])) return x.k === 7 ? `\u201C${w[i2]}\u201D is not a day of the week here.` : x.k === 1 ? `\u201C${w[i2]}\u201D is not a month here.` : x.k === 3 ? `\u201C${w[i2]}\u201D is not a half of the day here, like \u201C${a[i2]}\u201D.` : like3;
    if (!digits3(w[i2])) return like3;
    if (x.k === 2 && +w[i2] > 28 && +w[i2] <= 31) day = +w[i2];
    if (x.to === void 0 || +w[i2] >= x.from && +w[i2] <= x.to) continue;
    if (x.k === 2 && x.to < 31 && +w[i2] <= 31) return `That month has only ${x.to} days, and the parts of a date have to agree.`;
    return `That part is the ${x.k === 7 ? "day of the week" : UNITS[x.k]}, which ${x.k > 3 && x.k < 7 ? "go" : "goes"} from ${x.from} to ${x.to}.`;
  }
  return day ? `That month has no day ${day}, and the parts of a date have to agree.` : like3;
}
function dateWhy(n, want) {
  const parts2 = touched(n, want), from2 = parts2.flatMap((p) => [...reads(p)]);
  if (!from2.length) return null;
  let at3 = null;
  for (const p of parts2) walk2(p, (x) => {
    if (!at3 && isDateOp(x) && x.at) at3 = x.at;
  });
  if (!at3) return null;
  const found = wanted(n, want);
  if (!found.length) {
    const T = from2.find((T2) => Number.isFinite(T2.v));
    const no = T && impossible(T, plan(n, T), n.v, String(want));
    if (no?.reads) return { at: at3, ...no };
    return { at: at3, reason: no || "This is not a valid date, so there is no day to change." };
  }
  const moved = found.map(({ T, t }) => Math.min(...ZONES.map((z) => {
    const a = z.of(T.v), b = z.of(t);
    return a.filter((x, i2) => x !== b[i2]).length;
  })));
  return { at: at3, reason: Math.min(...moved) > 1 ? "That moves more than one part of it, and Backwrite found no single number or text in your code that does that. Try changing one part at a time." : "Backwrite found no single number or text in your code that moves it there." };
}

// src/reasons.js
var AP = Array.prototype;
var SP2 = String.prototype;
var TP = Object.getPrototypeOf(Uint8Array.prototype);
var all3 = (names5, ...from2) => new Set(names5.split(" ").flatMap((k) => from2.map((o) => o[k])).filter(Boolean));
var SEARCH = all3("indexOf lastIndexOf search", AP, SP2, TP);
var TEST = all3("findIndex findLastIndex", AP, TP);
var KEYS = all3("keys", AP, TP);
var PARTED = /^(resolvedOptions|formatToParts)$/;
var LAST = all3("lastIndexOf findLastIndex", AP, SP2, TP);
var SYMBOLS = new Set(Object.getOwnPropertyNames(Symbol).map((k) => Symbol[k]).filter((x) => typeof x === "symbol"));
function calledNote(f, r, at3) {
  if (typeof r !== "number" || !at3) return null;
  if (SEARCH.has(f) || TEST.has(f)) return { kind: "lost", at: at3, say(code2, on, is, show3) {
    const what = at3.arg && show3(at3.arg), where = at3.on && show3(at3.on);
    if (!what || !where) return `${is} a position, found by ${code2}${on}. It changes when what is searched changes.`;
    if (r === -1) return TEST.has(f) ? `${is} the -1 that means no item of ${where} passes ${what}${on}.` : `${is} the -1 that means ${what} was not found in ${where}${on}.`;
    return `${is} the place where ${TEST.has(f) ? `the ${LAST.has(f) ? "last" : "first"} item that passes ${what}` : what} was found in ${where}${on}. It changes when what is searched changes.`;
  } };
  return null;
}
var stepNote = (f, at3) => KEYS.has(f) && at3 ? { kind: "lost", at: at3, say: (code2, on, is, show3) => `${is} a position in ${at3.on ? show3(at3.on) : "a list"}, counted by ${code2}${on}. No number in your code sets it.` } : null;
var filled = (f, at3) => PARTED.test(f?.name) && at3 ? { kind: "outside", at: at3, say: (code2, on) => `The browser filled this in for ${code2}${on}. Your code doesn't set it.` } : null;
function readNote(v, name, r, at3) {
  const note2 = (kind, say) => ({ kind, at: at3, say });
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
var byteNote = (v, name, at3) => ArrayBuffer.isView(v) && /^\d+$/.test(String(name)) ? { kind: "lost", at: at3, say(code2, on, is, show3) {
  const list3 = at3.of ? show3(at3.of) : "a list", what = v.BYTES_PER_ELEMENT === 1 ? "byte" : "number";
  return `${is} ${what} ${name} (counted from 0) of the ${v.length} in ${list3}${on}. Backwrite can't follow what was put there, such as a file or an encoded text, back to one place in your code.`;
} } : null;
var typeNote = (r, at3) => ({ kind: "fixed", at: at3, say: (code2, on) => `This is what kind of value it is, asked by ${code2}${on}. JavaScript has fixed names for that, such as \u201C${r}\u201D.` });
var engineNote = (at3) => ({ kind: "outside", at: at3, say: (code2, on) => `This is JavaScript's own error message, read by ${code2}${on}. It isn't written in your code.` });

// src/offers.js
var bits3 = (s) => String(s).split(/(\d+(?:\.\d+)?|\p{L}+)/u);
var number4 = (s) => /^\d/.test(s);
var alike3 = (a, b) => a === b || number4(a) && number4(b) && +a === +b;
var loose = (s) => s.replace(/\s+/g, " ");
function along(was, asked2, says2) {
  if (says2 === asked2 || says2 === was) return 0;
  const a = bits3(was), b = bits3(asked2), c = bits3(says2);
  let more3 = 0, typed = 0;
  if (a.length === b.length && a.length === c.length) {
    const fits = a.every((x, i2) => {
      if (!alike3(x, b[i2])) {
        typed++;
        return alike3(b[i2], c[i2]);
      }
      if (alike3(x, c[i2])) return true;
      if (i2 % 2) {
        more3++;
        return true;
      }
      return loose(x) === loose(c[i2]);
    });
    if (fits && typed) return more3;
  }
  const d = diff(was, asked2), word = /[\p{L}\p{N}]/u;
  let { s, e } = d;
  while (s > 0 && word.test(was[s - 1])) s--;
  while (e < was.length && word.test(was[e])) e++;
  const old = was.slice(s, e), now2 = asked2.slice(s, asked2.length - (was.length - e)), n = old ? was.split(old).length - 1 : 0;
  return n > 1 && word.test(old) && was.split(old).join(now2) === says2 ? n - 1 : 0;
}
function offers(was, asked2, tried) {
  if (typeof was !== "string") return [];
  const out = /* @__PURE__ */ new Map();
  for (const { c, says: says2, count: count2 } of tried) {
    if (typeof says2 !== "string" || count2 || says2.length > 2e3 || c.kind === "number" && String(c.to).replace(/\D/g, "").length > 12) continue;
    const more3 = along(was, String(asked2), says2);
    if (more3 && !out.has(says2)) out.set(says2, { ...c, reads: says2, more_: more3 });
  }
  return [...out.values()].sort((a, b) => a.more_ - b.more_).slice(0, 3).map(({ more_, ...c }) => c);
}
function spelled(p, now2) {
  const x = human(now2), attempt10 = (f) => {
    try {
      return f();
    } catch {
      return void 0;
    }
  };
  const ways = p.t === "fmt" && !p.plain && typeof p.num.v === "number" ? [p.f] : p.t === "fn" ? p.args.filter((a) => typeof a.v === "number").map((a) => (y) => p.f(...p.args.map((b) => b === a ? y : b.v))) : [];
  if (Number.isFinite(x) && /\p{L}/u.test(p.v)) for (const f of ways) for (const y of [x, -x]) {
    const s = attempt10(() => f(y));
    if (typeof s === "string" && along(p.v, now2, s)) return s;
  }
  return null;
}
var root2 = (n) => {
  while (n.src && n.t !== "fmt") n = n.src;
  return n;
};
var filled2 = (n) => {
  for (; n; n = n.src) if (n.t === "pad") return /^0+$/.test(u(n.pad));
  return false;
};
function zeros(node, shown3, typed) {
  const a = bits3(shown3), b = bits3(typed);
  if (!node || a.length !== b.length) return false;
  let at3 = 0, any = false;
  const spans2 = a.map((x) => [at3, at3 += x.length]), parts2 = [];
  at3 = 0;
  for (const p of flat(node)) parts2.push([at3, at3 += p.v.length, p]);
  return a.every((x, i2) => {
    if (x === b[i2]) return true;
    if (!number4(x) || !number4(b[i2]) || +x !== +b[i2]) return false;
    const front2 = !x.startsWith(b[i2]);
    if (front2 && !x.endsWith(b[i2])) return false;
    const [from2, to] = front2 ? [spans2[i2][0], spans2[i2][1] - b[i2].length] : [spans2[i2][0] + b[i2].length, spans2[i2][1]], made3 = parts2.filter(([s, e]) => e > from2 && s < to).map(([, , p]) => p);
    return any = made3.length > 0 && made3.some((p) => front2 ? filled2(p) : root2(p).t === "fmt" && !root2(p).plain);
  }) && any;
}
var uses = (node, has2) => new Set(flat(node).filter(has2).map((p, i2) => root2(p).t === "fmt" ? root2(p) : i2)).size;

// src/nearly.js
var LETTER = /\p{L}/u;
var texts2 = (lits) => lits.filter((l) => typeof l.value === "string" && l.kind !== "key" && l.value.length <= 5e3);
function homes2(lits, old, text) {
  const d = diff(old, text), out = [], low = (s) => {
    const r = s.toLowerCase();
    return r.length === s.length ? r : s;
  }, seen2 = low(old);
  for (const l of texts2(lits)) {
    const v = l.value;
    if (v.length < 4 || !LETTER.test(v) || v.length > old.length + 200) continue;
    for (let i2 = seen2.indexOf(low(v)), n = 0; i2 >= 0 && n < 20; i2 = seen2.indexOf(low(v), i2 + 1), n++) {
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
  const parts2 = flat(root3), d = diff(root3.v, text), out = [];
  if (parts2.length < 2) return out;
  let at3 = 0;
  const from2 = parts2.map((p) => {
    const x = at3;
    at3 += p.v.length;
    return x;
  }), end = (i2) => from2[i2] + parts2[i2].v.length;
  const first = parts2.findIndex((p, i2) => end(i2) > d.s), last2 = parts2.findLastIndex((p, i2) => from2[i2] < d.e);
  if (first < 0 || last2 <= first) return out;
  const k = text.indexOf(parts2[first + 1].v, from2[first] + 1), to = text.length - (root3.v.length - end(last2)), b = text.lastIndexOf(parts2[last2 - 1].v, to - 1 - parts2[last2 - 1].v.length);
  if (k > 0) out.push([parts2[first], text.slice(from2[first], k)]);
  if (b >= 0) out.push([parts2[last2], text.slice(b + parts2[last2 - 1].v.length, to)]);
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
  const NUM = /-?\d+(?:\.\d+)?/g, bare4 = (s) => s.replace(NUM, "#"), nums = (s) => (s.match(NUM) || []).map(Number), was = nums(old), want = nums(text);
  const off3 = want.map((n, i2) => n !== was[i2] ? i2 : -1).filter((i2) => i2 >= 0), k = off3[0];
  if (bare4(old) !== bare4(text) || off3.length !== 1 || was.length < 2 || ![...was, ...want].every(Number.isInteger)) return null;
  const up = want[k] > was[k], seen2 = /* @__PURE__ */ new Map();
  let left2 = 34;
  const ask = function* (x) {
    if (!seen2.has(x)) {
      left2--;
      const v = yield x;
      seen2.set(x, typeof v === "string" && bare4(v) === bare4(old) ? { v, n: nums(v) } : null);
    }
    return seen2.get(x);
  };
  const past2 = (r) => !r || (up ? r.n[k] >= want[k] : r.n[k] <= want[k]);
  for (const dir of [1, -1]) {
    let near2 = x0, far = null;
    for (let step2 = 1; step2 <= 4096 && far === null && left2 > 8; step2 *= 2) {
      const r2 = yield* ask(x0 + dir * step2);
      if (r2 && (up ? r2.n[k] < was[k] : r2.n[k] > was[k])) break;
      if (past2(r2)) far = x0 + dir * step2;
      else near2 = x0 + dir * step2;
    }
    while (far !== null && Math.abs(far - near2) > 1 && left2 > 4) {
      const x = Math.round((near2 + far) / 2);
      if (past2(yield* ask(x))) far = x;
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
      const seen2 = /* @__PURE__ */ new Map(), back = /* @__PURE__ */ new Map(), w = turned ? [...old.slice(s, s + n)].reverse().join("") : old.slice(s, s + n);
      if (w === v && !turned || w.length !== n || ![...w].every((c, i2) => (seen2.get(v[i2]) ?? c) === c && (back.get(c) ?? v[i2]) === v[i2] && (seen2.set(v[i2], c), back.set(c, v[i2])))) continue;
      if ([...seen2.keys()].filter((c) => LETTER.test(c)).length < 3) continue;
      const after = old.slice(s + n), asked2 = text.slice(s, text.length - after.length), sets = /[a-z]/.test(v) ? [ABC, ABC.toUpperCase()] : [ABC.toUpperCase(), ABC];
      const probe2 = [...new Set(v + sets.join("") + "0123456789")].join("");
      out.push({ lit: l, probe: probe2, solve(says2) {
        if (typeof says2 !== "string" || !says2.startsWith(old.slice(0, s)) || !says2.endsWith(after) || says2.length !== s + probe2.length + after.length) return null;
        let m = [...says2.slice(s, s + probe2.length)];
        if (turned) m.reverse();
        const was = /* @__PURE__ */ new Map();
        m.forEach((c, i2) => {
          if (!was.has(c)) was.set(c, probe2[i2]);
        });
        const now2 = [...asked2].map((c) => was.get(c));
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
  const all4 = signs(v), worth = [...v].map(() => []), groups = /* @__PURE__ */ new Map();
  for (let i2 = v.length - 1; i2 >= 0; i2--) for (const s of all4) if (s !== v[i2]) {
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
    const next3 = /* @__PURE__ */ new Map(), put4 = (sum3, text, n) => {
      const old = next3.get(sum3);
      if (!old || old[1] > n) next3.set(sum3, [text, n]);
    };
    for (const [sum3, [text, n]] of ways) {
      put4(sum3, text + c, n);
      for (const [s, w] of worth[i2]) put4(sum3 + w, text + s, n + 1);
    }
    if (next3.size > 2e4) return null;
    ways = next3;
  }
  return ways.get(want - now2)?.[0] ?? null;
}
var intact = (before2, after) => before2.size === after.size && [...before2].every(([k, v]) => after.has(k) && !(/\b(undefined|NaN)\b/.test(after.get(k)) && !/\b(undefined|NaN)\b/.test(v)));
var short = (s, n = 44) => {
  s = String(s).replace(/\s*\n\s*/g, " \u23CE ");
  return s.length > n ? s.slice(0, n - 1) + "\u2026" : s;
};
function around3(says2, asked2) {
  says2 = String(says2);
  if (says2.length <= 50) return short(says2, 60);
  const { s } = diff(says2, String(asked2)), from2 = Math.max(0, Math.min(s - 18, says2.length - 44));
  return (from2 ? "\u2026" : "") + short(says2.slice(from2), 46);
}
var off = (says2, asked2) => {
  const d = diff(says2, asked2);
  return Math.max(d.e - d.s, d.mid.length);
};
function filled3(root3, d) {
  let at3 = 0;
  for (const p of flat(root3)) {
    const a = at3;
    at3 += p.v.length;
    if (p.t === "pad" && a <= d.s && at3 >= d.e && p.pad) return { fill: p.pad, width: p.v.length };
  }
  const stack = [root3], seen2 = /* @__PURE__ */ new Set();
  while (stack.length && seen2.size < 2e3) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (n.whole?.side) return { fill: " ", width: n.v.length, whole: true };
    if (n.t === "pad" && n.pad) return { fill: n.pad, width: n.v.length };
    if (n.t === "cat") stack.push(...n.parts);
    else if (n.t === "sub") stack.push(n.src);
  }
  return null;
}
function whyNot(root3, old, asked2, tried, name) {
  const num2 = typeof old === "number", text = String(asked2), was = String(old);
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
    const far = (t3) => Math.abs(Number(t3.says) - Number(asked2)), t2 = ran.reduce((a, b) => far(b) < far(a) ? b : a);
    if (typeof t2.says === "number" && far(t2) <= 1e-6 * Math.max(1, Math.abs(asked2))) return `With ${name(t2.c.lit)} at ${to(t2.c)} this reads ${t2.says}. That is close, but Backwrite found nothing that gives exactly ${asked2}.`;
    return `${change2(t2.c)} cannot reach that: this would read ${around3(t2.says, text)}.${rounds(t2)}`;
  }
  const t = ran.reduce((a, b) => off(String(b.says), text) < off(String(a.says), text) ? b : a), says2 = String(t.says);
  if (says2 === was) return `${change2(t.c)} makes no difference in the end: this still reads \u201C${around3(says2, text)}\u201D.${rounds(t)}`;
  if (t.count) return `${change2(t.c)} also changes how many things are shown.${rounds(t)}`;
  const pad2 = root3 && filled3(root3, diff(was, text)), bare4 = (s) => s.split(pad2.fill[0]).join("");
  if (pad2 && bare4(says2) === bare4(text)) return `The code fills this up to a fixed width${pad2.whole ? "" : ` of ${pad2.width}`}, so with ${name(t.c.lit)} at ${to(t.c)} it reads \u201C${around3(says2, text)}\u201D. Type it that way, with the filling.`;
  const more3 = along(was, text, says2), n = root3 && more3 ? uses(root3, (p) => allLits(p).has(t.c.lit.id)) : 0;
  return `${change2(t.c)} ${n > 1 ? `changes more than that, because it is used in ${n} parts of this text` : more3 ? "changes more than that" : "cannot reach that"}: it would read \u201C${around3(says2, text)}\u201D.${rounds(t)}`;
}
var rounds = (t) => t.turns ? " The loops in the code would also run a different number of times." : "";
var BITS2 = /^(&|\||\^|<<|>>|>>>|~)$/;
function mixed(parts2) {
  parts2 = parts2.filter((p) => p.t !== "lit" && p.t !== "k").slice(0, 8);
  if (parts2.length < 2) return false;
  const sets = parts2.map(allLits), shared = [...sets[0]].filter((i2) => sets.every((s) => s.has(i2)));
  if (!shared.length) return false;
  const seen2 = /* @__PURE__ */ new Set(), stack = [parts2[0]];
  let bits4 = 0;
  while (stack.length && bits4 < 8) {
    const n = stack.pop();
    if (!(n instanceof N) || seen2.has(n)) continue;
    seen2.add(n);
    if (n.t === "op" && BITS2.test(n.op)) bits4++;
    stack.push(...kids(n));
  }
  if (bits4 < 8) return false;
  const tries = leaves(parts2[0]).filter((l) => l.t === "lit" && Number.isInteger(l.v) && shared.includes(l.id)).slice(0, 12);
  let all4 = 0;
  for (const l of tries) if (parts2.every((p) => moves(p, l, l.v + 1)) && ++all4 > 1) return true;
  return false;
}
function picked(parts2, lits) {
  const p = parts2[0]?.src;
  return parts2.length > 1 && p?.t === "lit" && parts2.every((q, i2) => q.t === "sub" && q.src === p && q.v.length === 1) && parts2.some((q, i2) => i2 && q.s !== parts2[i2 - 1].e) ? lits[p.id] : null;
}

// src/files.js
var MARK2 = "\0";
var heading = (name) => `
${MARK2}${name}${MARK2}
`;
var HEAD = /\n\u0000\u0001([^\u0000]*)\u0000\u0001\n/g;
function split2(text) {
  const out = [];
  for (const m of text.matchAll(HEAD)) {
    if (out.length) out[out.length - 1].end = m.index;
    out.push({ name: m[1], start: m.index + m[0].length, end: text.length });
  }
  return out;
}
function fileAt(text, at3) {
  const e = text.lastIndexOf(MARK2 + "\n", at3 - 1), s = e < 0 ? -1 : text.lastIndexOf(MARK2, e - 1);
  return s < 0 ? { from: 0 } : { file: text.slice(s + 2, e), from: e + 3 };
}
var onLine = (w) => `line ${w.line}${w.file ? " of " + w.file.replace(/^(.*\/)?node_modules\//, "") : ""}`;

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
function label(v, o, seen2 = /* @__PURE__ */ new Map()) {
  if (isPrim2(v)) return origin(v, o);
  if (!plainObj(v)) return v;
  if (seen2.has(v)) return seen2.get(v);
  const copy2 = Array.isArray(v) ? [] : {};
  seen2.set(v, copy2);
  for (const k of Object.keys(v)) copy2[k] = label(v[k], o, seen2);
  return copy2;
}
function addLabels({ rt, ours, mine, special, timeOf }, { sites, marks, force }) {
  const base = { ...rt }, dates = /* @__PURE__ */ new WeakMap(), fed = /* @__PURE__ */ new WeakMap(), thrown = /* @__PURE__ */ new WeakSet(), choices = /* @__PURE__ */ new Map();
  let cur = null, counting = null;
  const mark2 = (m) => m === void 0 ? cur : marks[m];
  const loose2 = (x) => isPrim2(x);
  const known4 = (x) => x instanceof N || plainObj(x) && deep(x) !== x || ArrayBuffer.isView(x);
  const decide = (key, at3, val) => {
    let c = choices.get(key);
    if (!c) choices.set(key, c = { at: at3, seq: [] });
    const f = force?.get(key);
    if (f && c.seq.length < f.length) val = f[c.seq.length];
    if (c.seq.length < 1e5) c.seq.push(val);
    return val;
  };
  const dated = (x, hint) => x instanceof Date && dates.has(x) && !timeOf(x) ? origin(hint === "number" ? +x : String(x), dates.get(x)) : x;
  function inside5(r, o, seen2 = /* @__PURE__ */ new Set()) {
    if (seen2.has(r)) return;
    seen2.add(r);
    for (const k of Object.keys(r)) {
      if (loose2(r[k])) r[k] = origin(r[k], o);
      else if (plainObj(r[k])) inside5(r[k], o, seen2);
    }
  }
  function called2(r, f, self, a, at3) {
    if (typeof f !== "function" || ours(f) || PASS.has(f)) return r;
    if (NAMES2.has(f) && Array.isArray(r)) return r.map((x) => typeof x === "string" ? origin(x, { kind: "name", at: at3 }) : x);
    if (f === Object.entries) {
      for (const e of r) if (loose2(e[0])) e[0] = origin(e[0], { kind: "name", at: at3 });
      return r;
    }
    const all4 = [self, ...a], date = all4.find((x) => x instanceof Date && dates.has(x));
    const note2 = loose2(r) && calledNote(f, r, at3);
    if (note2) return origin(r, note2);
    if (loose2(r) && self instanceof Error && !thrown.has(self) && f === Error.prototype.toString) return origin(r, engineNote(at3));
    if (f === Error || Object.getPrototypeOf(f) === Error) thrown.add(r);
    const keys = isObj2(r) && stepNote(f, at3);
    if (keys) {
      fed.set(r, keys);
      return r;
    }
    const set2 = plainObj(r) && filled(f, at3);
    if (set2) {
      inside5(r, set2);
      return r;
    }
    if (isObj2(self) && fed.get(self)?.say && plainObj(r)) {
      inside5(r, fed.get(self));
      return r;
    }
    if (fed.has(Object(self)) && loose2(r)) return origin(r, { kind: "lost", at: at3 });
    if (loose2(r)) {
      const nth = all4.filter(known4);
      if (nth.length && nth.every((x) => x.o?.nth)) return origin(r, nth[0].o);
      if (f === Math.random || f.name === "randomUUID") return origin(r, { kind: "random", at: at3 });
      if (f === Date.now || f === Date || f.name === "now" && isNative(f)) return origin(r, { kind: "date", now: true, at: at3 });
      if (date) return origin(r, dates.get(date));
      if (f === AP2.push || f === AP2.unshift) return origin(r, { kind: "count", at: at3, onto: true });
      if (!isNative(f) && !a.some(ArrayBuffer.isView)) return special.has(f) ? r : origin(r, { kind: at3?.doc ? "lost" : "outside", at: at3 });
      if (typeof r === "boolean" && (Array.isArray(self) || all4.some(known4) || self instanceof Set || self instanceof Map)) return origin(r, { kind: "comparison", at: at3 });
      return all4.some(known4) || Array.isArray(self) ? origin(r, { kind: "lost", at: at3 }) : r;
    }
    if (plainObj(r) && (!special.has(f) || f === RegExp.prototype.exec || f === JSON.parse || f.name === "structuredClone") && isNative(f) && all4.some(known4)) {
      inside5(r, { kind: "lost", at: at3 });
    }
    if (isObj2(r) && / Iterator\]$/.test(Object.prototype.toString.call(r)) && !special.has(f) && isNative(f) && all4.some(known4)) fed.set(r, at3);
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
  function* marked(x, at3) {
    const tag = Object.prototype.toString.call(x), set2 = tag.includes("Set"), o = { kind: "lost", at: at3, via: set2 ? "set" : "map" };
    for (const e of base.it(x)) {
      if (loose2(e)) yield origin(e, o);
      else if (!set2 && Array.isArray(e) && loose2(e[0])) yield [origin(e[0], o), ...e.slice(1)];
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
  const named2 = (r, at3) => {
    if (r instanceof N) {
      for (const p of flat(r)) if (p.t === "k") p.json = at3;
    }
    return r;
  };
  const during = (at3, go) => {
    const old = cur;
    cur = at3;
    try {
      return go();
    } finally {
      cur = old;
    }
  };
  const lostAt = (at3) => at3.say ? at3 : { kind: "lost", at: at3 };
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
    B(o, a, b, m, s) {
      if (m === void 0) {
        const h = o === "+" ? "string" : "number", r = base.B(o, dated(a, h), dated(b, h));
        if (s !== void 0 && r instanceof N && r.t === "op") r.made ??= marks[s];
        return r;
      }
      return origin(decide("m" + m, marks[m], base.B(o, a, b)), { kind: "comparison", at: marks[m] });
    },
    opset: (r, o, x, s, m) => rt.set(r.o, r.k, rt.B(o, r.v, x, void 0, m), s),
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
    T: (ids2, xs) => base.T(ids2, xs.map((x) => dated(x, "string"))),
    get(o, k, m) {
      const r = base.get(o, k), v = u(o), name = u(k);
      if (fed.has(Object(v)) && isObj2(r) && !Array.isArray(r)) fed.set(r, true);
      if (m !== void 0 && name === "index" && r instanceof N && r.t === "origin") {
        const o2 = readNote(v, name, r.v, marks[m]);
        if (o2) r.o = o2;
      }
      if (m === void 0 || !loose2(r) || v == null) return r;
      const at3 = marks[m];
      if (name === "length" && (typeof v === "string" || Array.isArray(v) || ArrayBuffer.isView(v))) return origin(r, { kind: "count", at: at3, letters: typeof v === "string" });
      if (name === "size" && (v instanceof Map || v instanceof Set)) return origin(r, { kind: "count", at: at3 });
      const note2 = readNote(v, name, r, at3);
      if (note2) return origin(r, note2);
      const byte = typeof r === "number" && byteNote(v, name, at3);
      if (byte) return origin(r, byte);
      if (/^(message|name)$/.test(name) && v instanceof Error && !thrown.has(v)) return origin(r, engineNote(at3));
      if (v === Math) return origin(r, { kind: "fixed", at: at3 });
      if (fed.has(Object(v))) return origin(r, { kind: "lost", at: at3 });
      return (typeof v === "object" || typeof v === "function") && hostGetter(v, name) ? origin(r, { kind: "outside", at: at3 }) : r;
    },
    it: (x, m) => isObj2(x) && (fed.get(x)?.start ?? fed.get(x)?.say) !== void 0 ? handed(x, lostAt(fed.get(x))) : /^\[object (Set|Map)( Iterator)?\]$/.test(Object.prototype.toString.call(x)) ? marked(x, mark2(m)) : base.it(x),
    // A text handed to eval: what is written in it is not in the source as code.
    did: (h, r) => called2(base.did(h, r), eval, void 0, [h.text], sites[h.s]),
    lost: (v, s) => origin(v, { kind: "lost", at: sites[s] }),
    X: (l, xs) => base.X(l, xs.map((x) => dated(x, "string"))),
    call: (f, a, s) => during(sites[s], () => called2(base.call(f, a, s), f, void 0, a, sites[s])),
    callm(o, k, a, s, given3) {
      return during(sites[s], () => {
        const v = u(o), f = given3 ?? v?.[u(k)];
        if ((f === AP2.filter || f === AP2.some || f === AP2.every || f === AP2.find) && typeof a[0] === "function") {
          const g2 = a[0];
          a = [function(...x) {
            return decide("s" + s, sites[s], !!u(rt.sup(g2, this, x)));
          }, ...a.slice(1)];
          mine.set(a[0], true);
        }
        const g = f === Array.from ? a[1] : PLACES.has(f) ? a[0] : null;
        if (typeof g === "function" && !isNative(g)) {
          const own8 = function(...x) {
            if (typeof x[1] === "number") x[1] = origin(x[1], { kind: "count", nth: u(k), at: sites[s] });
            return rt.sup(g, this, x);
          };
          mine.set(own8, true);
          a = f === Array.from ? [a[0], own8, ...a.slice(2)] : [own8, ...a.slice(1)];
        }
        const r = base.callm(o, k, a, s, given3);
        if (r instanceof N && r.t === "op" && (f === Math.max || f === Math.min)) {
          r.at = sites[s];
          return r;
        }
        if (f === JSON.stringify && r instanceof N) return named2(r, sites[s]);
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
      } else if (isObj2(x) && !ours(C) && !plainObj(x) && !BUILTIN.some((B) => x instanceof B) && a.some(known4)) fed.set(x, true);
      return x;
    }
  });
  return { dates, choices };
}
function onlyLabels(n) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [n];
  while (stack.length) {
    const x = stack.pop();
    if (seen2.has(x)) continue;
    seen2.add(x);
    if (x.t === "lit") return false;
    stack.push(...kids3(x));
  }
  return true;
}
var kids3 = (n) => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean);
function find(root3, want) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3], out = [];
  while (stack.length) {
    const x = stack.pop();
    if (seen2.has(x)) continue;
    seen2.add(x);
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
function place(source2, at3) {
  source2 = at3.doc ?? source2;
  const { file, from: from2 } = fileAt(source2, at3.start);
  return { ...file !== void 0 && { file, from: from2, ...at3.doc && { library: true } }, line: source2.slice(from2, at3.start).split("\n").length, start: at3.start, end: at3.end, text: source2.slice(at3.start, at3.end) };
}
var and = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
var nameLit = (source2, l) => `${l.label ? snippet(l.label) : snippet(l.raw)} (${onLine(place(source2, l))})`;
function sayOrigin(source2, o, direct) {
  const w = o.at && place(source2, o.at), code2 = w && snippet(w.text), on = w ? ` (${onLine(w)})` : "";
  const is = direct ? "This is" : "This is worked out from";
  let reason;
  if (o.far) return { kind: "lost", reason: `${is} so many steps, each using the last one again, that Backwrite can't follow them back to a number in your code.`.replace("This is so", "This took so") };
  if (!w) return o.kind === "code" ? { kind: "code", reason: "This is the text of a function that is not in your code." } : null;
  if (o.say) {
    const reason2 = o.say(code2, on, is, ([a, b]) => snippet((o.at.doc ?? source2).slice(a, b)));
    return { kind: o.kind, reason: reason2, where: w };
  }
  switch (o.kind) {
    case "code":
      reason = o.own ? `This is the text of a function in your code (${onLine(w)}). Change it there; here Backwrite only changes numbers and text inside it.` : `This is the text of a function that is not in your code, asked for by ${code2}${on}.`;
      break;
    case "count": {
      const of = o.at.of ? snippet((o.at.doc ?? source2).slice(...o.at.of).replace(o.onto ? /\s*\??\.\s*(push|unshift)$/ : /$^/, "")) : null;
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
function restless(source2, node) {
  const o = node instanceof N && find(node, (x) => x.t === "origin" && (x.o.kind === "random" || x.o.kind === "date" && x.o.now))[0]?.o, r = o && sayOrigin(source2, o);
  return r ? { ...r, reason: `${r.reason} And it keeps changing on its own.` } : null;
}
function why(source2, node, value, more3) {
  const r = because(source2, node, value, more3), v = more3.raw ?? node?.v;
  if (!r || value === void 0 || more3.goal || !/^(comparison|branch|fixed)$/.test(r.kind) || !/^(true|false)$/.test(String(v).trim()) || /^(true|false)$/.test(String(value).trim())) return r;
  const w = r.where && snippet(r.where.text), on = r.where && onLine(r.where);
  return { ...r, reason: r.kind === "comparison" ? `This is the yes/no answer to ${w} (${on}), so it can only say true or false, not \u201C${around3(String(value).trim(), String(v))}\u201D.` : `This is a yes/no answer, so it can only say true or false. ${r.reason}` };
}
function because(source2, node, value, { lits, locked, goal, only, dates, raw, fake }) {
  const fn = typeof raw === "function" && written(raw);
  if (fn && source2.slice(fn.start, fn.end) === fn.home.source.slice(fn.start, fn.end)) return sayOrigin(source2, { kind: "code", at: fn, own: true });
  if (!(node instanceof N)) return raw instanceof Date && dates.has(raw) ? sayOrigin(source2, dates.get(raw), true) : null;
  const now2 = clocked(node) && find(node, (x) => x.o?.now)[0];
  if (now2) return sayOrigin(source2, { ...now2.o, moved: now2.moved });
  const day = value !== void 0 && !goal && dateWhy(node, typeof node.v === "number" ? typeof value === "number" ? value : human(value) : String(value));
  if (day) {
    const w = place(source2, day.at);
    return { kind: "date", reason: `This comes from a date, ${snippet(w.text)} (${onLine(w)}). ${day.reason}`, where: w, ...day.reads !== void 0 && { reads: day.reads } };
  }
  const clock = value === void 0 || goal ? [] : touched(node, String(value)).map((p) => find(p, (x) => x.o?.now)[0] || !(typeof p.v === "string" && (!/\p{L}/u.test(p.v) || String(value).includes(p.v))) && null).filter((x) => x !== false);
  if (clock.length && clock.every(Boolean)) return sayOrigin(source2, { ...clock[0].o, moved: clock[0].moved });
  let parts2 = [node], wanted2 = [value];
  if (typeof node.v === "string" && value !== void 0 && !goal) {
    const text = String(value), d = diff(node.v, text), all4 = flat(node);
    let at3 = 0;
    parts2 = [];
    wanted2 = [];
    for (const p of all4) {
      const a = at3, b = at3 += p.v.length;
      if (a <= d.s && b >= d.e) {
        parts2.push(p);
        wanted2.push(text.slice(a, text.length - (node.v.length - b)));
      }
    }
    at3 = 0;
    const hit = parts2.length ? [] : all4.filter((p) => {
      const a = at3, b = at3 += p.v.length;
      return b > d.s && a < d.e;
    });
    if (mixed(hit)) return { kind: "several", reason: "Every part of this is worked out from many of the same values at once, as in a checksum, so one part can't change on its own." };
    const from2 = picked(hit, lits);
    if (from2) return { kind: "several", reason: `These letters are picked out of ${nameLit(source2, from2)} one at a time, at places that the code works out. Backwrite can't tell what would pick other ones.` };
    if (!parts2.length && all4.length > 1) return { kind: "several", reason: `That changes more than one part of this at once${both(source2, all4, d, lits)}. Try changing one part at a time.` };
  } else if (typeof node.v === "string" && !goal) parts2 = flat(node);
  const key = value !== void 0 && !goal && jsonName(source2, node, String(value));
  if (key) return key;
  for (const p of parts2) {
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
  for (const [i2, p] of parts2.entries()) {
    if (goal || !(typeof p.v === "number" || p.t === "fmt") || typeof wanted2[i2] === "number" || !Number.isNaN(human(wanted2[i2])) || p.t === "fmt" && readBack(p.f, String(wanted2[i2]))) continue;
    const from2 = [...allLits(p)].map((i3) => lits[i3]);
    const one2 = from2.length === 1 ? from2[0] : null;
    return { kind: "number", reason: `This is a number${one2 ? `, from ${nameLit(source2, one2)}` : ""}, ${/\d/.test(wanted2[i2]) ? `and Backwrite can't read \u201C${around3(wanted2[i2], p.v)}\u201D as ${typeof (p.num ?? p).v === "bigint" ? "a whole one" : "one"}` : "so it needs a number"}.`, ...one2 ? { where: place(source2, one2) } : {} };
  }
  if (parts2.length === 1 && value !== void 0 && !goal && typeof node.v === "string" && typeof wanted2[0] === "string") {
    const s = spelled(parts2[0], wanted2[0]), at3 = s === null ? -1 : wholeAt(node, parts2[0]);
    if (at3 >= 0) return { kind: "format", reason: `With that number the code writes \u201C${around3(s, wanted2[0])}\u201D here, so type that instead.`, reads: node.v.slice(0, at3) + s + node.v.slice(at3 + parts2[0].v.length) };
  }
  const tight = !goal && tooBig(source2, parts2, wanted2);
  if (tight) return tight;
  const goals = goal ? [goal] : parts2.map((p, i2) => {
    const num2 = p.t === "fmt" ? p.num : typeof p.v === "number" ? p : null;
    if (!num2 || typeof num2.v === "bigint") return null;
    const r = p.t === "fmt" && readBack(p.f, String(wanted2[i2])), t = r ? r.v : typeof wanted2[i2] === "number" ? wanted2[i2] : typedNumber(wanted2[i2]);
    if (p.t === "fmt") return r ? { num: num2, target: t, accept: (x) => p.f(x) === r.shown } : null;
    return { num: num2, target: t, accept: (x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)) };
  }).filter(Boolean);
  const shown3 = !goals.length && parts2.findIndex((p) => p.t === "fmt" && typeof p.num.v !== "bigint");
  if (shown3 !== false && shown3 >= 0 && /^\D*[\d.]+(?:\s*[,;]\s*|\s+)\d/.test(wanted2[shown3]) && String(wanted2[shown3]).startsWith(parts2[shown3].v)) return { kind: "format", reason: `\u201C${wanted2[shown3]}\u201D is more than one number. Backwrite can change the \u201C${parts2[shown3].v}\u201D that is here, but not put another one beside it.` };
  if (shown3 !== false && shown3 >= 0) return { kind: "format", reason: `This is a number that the code shows as \u201C${parts2[shown3].v}\u201D. Shown that way, Backwrite found no number that reads \u201C${wanted2[shown3]}\u201D.` };
  const limit = inTheWay(source2, goals, { lits, locked, only });
  if (limit || goal) return limit;
  for (const p of parts2) {
    const r = allLits(p).size && sayMissing(source2, p, lits, true);
    if (r) return { ...r, unsure: true };
  }
  return null;
}
function wholeAt(node, part) {
  let at3 = 0;
  for (const p of flat(node)) {
    if (p === part) return at3;
    at3 += p.v.length;
  }
  return -1;
}
function jsonName(source2, node, text) {
  if (typeof node.v !== "string") return null;
  const d = diff(node.v, text);
  let at3 = 0;
  for (const p of flat(node)) {
    const from2 = at3;
    at3 += p.v.length;
    if (!p.json) continue;
    for (const m of p.v.matchAll(/"((?:[^"\\]|\\.)*)"\s*:/g)) {
      const s = from2 + m.index + 1;
      if (d.s >= s && d.e <= s + m[1].length) {
        const w = place(source2, p.json);
        return { kind: "name", where: w, reason: `This is the name of a property, written here by ${snippet(w.text)} (${onLine(w)}). Backwrite changes values in such text, not names.` };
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
function tooBig(source2, parts2, wanted2) {
  for (const [i2, p] of parts2.entries()) {
    const n = p.t === "fmt" && p.plain ? p.num : p;
    if (!n.fits) continue;
    const to = typeof n.v === "bigint" ? typedBig(wanted2[i2]) : typeof wanted2[i2] === "number" ? wanted2[i2] : typedNumber(wanted2[i2]), [lo, hi] = n.fits;
    if (to !== null && (to < lo || to > hi)) return { kind: "limit", sure: true, reason: `This is kept as ${/^[IU8]/.test(n.kind) && !/^Uint/.test(n.kind) ? "an" : "a"} ${n.kind}, which only holds whole numbers from ${lo} to ${hi}.` };
  }
  return null;
}
function both(source2, all4, d, lits) {
  let at3 = 0;
  const hit = all4.filter((p) => {
    const a2 = at3, b2 = at3 += p.v.length;
    return b2 > d.s && a2 < d.e;
  }).filter((p) => allLits(p).size);
  const inner2 = (l) => !l.label || l.grows || l.works || l.tally || l.exponent || l.soft || l.never;
  const [a, b] = [hit[0], hit[hit.length - 1]].map((p) => {
    const ids2 = p ? [...allLits(p)] : [];
    return ids2.length === 1 && !inner2(lits[ids2[0]]) ? lits[ids2[0]] : null;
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
    const w = place(source2, m.at), code2 = `${snippet(w.text)} (${onLine(w)})`, args = m.args;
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
    const order2 = args.length < 2 ? [] : args.map((_, i2) => i2).sort((a, b) => (args[b].v === m.v) - (args[a].v === m.v));
    for (const i2 of order2) {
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
function flipped(source2, change2, before2, after, again2, works3, key, asked2) {
  const cands = [];
  for (const [k, c] of before2.choices) {
    const b = after.choices.get(k)?.seq || [], i2 = c.seq.findIndex((x, i3) => i3 < b.length && x !== b[i3]);
    if (i2 >= 0) cands.push({ k, at: c.at, was: c.seq[i2], seq: c.seq });
  }
  cands.sort((a, b) => a.at.end - a.at.start - (b.at.end - b.at.start));
  for (const c of cands.slice(0, 6)) {
    if (!works3(again2(/* @__PURE__ */ new Map([[c.k, c.seq]])))) continue;
    const w = place(source2, c.at);
    const now2 = key === void 0 ? void 0 : after.error ? "and the program stops" : after.find(key) ? `and this reads \u201C${around3(u(after.find(key).value), asked2)}\u201D` : "and this is no longer shown";
    const to = !now2 ? "" : ` to ${change2.kind === "number" ? change2.text : `\u201C${around3(change2.to, change2.from)}\u201D`}`;
    return { kind: "branch", where: w, reason: `Changing ${nameLit(source2, change2.lit)}${to} turns ${snippet(w.text)} (${onLine(w)}) ${c.was ? "false" : "true"}. Then different code runs, ${now2 ?? "so it would end up somewhere else"}.` };
  }
  return null;
}
function lockedReason(source2, found) {
  const list3 = [...new Map(found.map((l) => [l.id, l])).values()].sort((a, b) => a.start - b.start);
  return { kind: "locked", where: place(source2, list3[0]), reason: `Everything that could change this is locked: ${and(list3.slice(0, 3).map((l) => nameLit(source2, l)))}${list3.length > 3 ? ` and ${list3.length - 3} more` : ""}.` };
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
    const w = M2 - s + 1, best = new Uint32Array((N2 - s + 1) * w), at3 = (i3, j2) => (i3 - s) * w + j2 - s;
    for (let x2 = N2 - 1; x2 >= s; x2--) for (let y2 = M2 - 1; y2 >= s; y2--) best[at3(x2, y2)] = eq(x2, y2) ? best[at3(x2 + 1, y2 + 1)] + 1 : Math.max(best[at3(x2 + 1, y2)], best[at3(x2, y2 + 1)]);
    let x = s, y = s;
    while (x < N2 && y < M2) if (eq(x, y)) {
      side(i2, x, j, y);
      out.push([a[x], b[y]]);
      i2 = ++x;
      j = ++y;
    } else if (best[at3(x + 1, y)] >= best[at3(x, y + 1)]) x++;
    else y++;
  }
  side(i2, N2, j, M2);
  for (let k = e; k > 0; k--) out.push([a[n - k], b[m - k]]);
  return out;
}
function compare(before2, after, was, now2 = was) {
  const also = [], A = group(before2.keys()), B = group(after.keys()), gone = [], came = [];
  const add2 = (k, l) => {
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
      for (const k of a) if (k !== now2) add2(k, k);
      continue;
    }
    const on = (l, m, own8) => l.filter((k) => k === own8 || m.there.has(k)), x = on(a, before2, was), y = on(b, after, now2), i2 = x.indexOf(was), j = y.indexOf(now2);
    const parts2 = i2 >= 0 && j >= 0 ? [[x.slice(0, i2), y.slice(0, j)], [x.slice(i2 + 1), y.slice(j + 1)]] : [[x, y]];
    for (const [p, q] of parts2) for (const [k, l] of align(p, q, before2, after)) add2(k, l);
  }
  return { also, note: [words2(gone, before2, after, now2, "no longer shown"), words2(came, after, before2, was, "now shown as well")].filter(Boolean).join(" ") };
}
var short2 = (s) => {
  s = s.trim().replace(/\s*\n\s*/g, " \u23CE ");
  return s.length > 40 ? s.slice(0, 39) + "\u2026" : s;
};
function words2(keys, mine, other, own8, what) {
  const still2 = new Set([...other.there.keys()].filter((k) => k !== own8).map((k) => other.get(k))), edited = other.get(own8);
  const names5 = keys.filter((k) => /^(text|log|return)$/.test(mine.there.get(k)) && (mine.get(k).trim() || mine.there.get(k) === "log")).map((k) => {
    const t = mine.get(k);
    return !t.trim() ? "an empty line" : (still2.has(t) || t === edited ? "one " : "") + `\u201C${short2(t)}\u201D`;
  });
  if (!names5.length) return "";
  const list3 = names5.length > 3 ? [...names5.slice(0, 2), `${names5.length - 2} other outputs`] : names5;
  const said = (list3.length > 1 ? list3.slice(0, -1).join(", ") + " and " : "") + list3[list3.length - 1];
  return said[0].toUpperCase() + said.slice(1) + (names5.length > 1 ? " are " : " is ") + what + ".";
}

// src/globals.js
var live = /* @__PURE__ */ new Set();
var names4 = (G) => new Set(ownKeys(G));
var KINDS2 = ["Object", "Function", "Array", "String", "Number", "Boolean", "Symbol", "BigInt", "Math", "JSON", "Map", "Set", "WeakMap", "WeakSet", "Promise", "RegExp", "Date", "Error", "Reflect", "Intl", "Iterator", "Element", "HTMLElement", "SVGElement", "Node", "NodeList", "HTMLCollection", "EventTarget", "Document", "DocumentFragment", "CharacterData", "Event", "URLSearchParams"];
var own6 = Object.getOwnPropertyDescriptor;
var { ownKeys } = Reflect;
var set = Object.defineProperty;
var things = (G) => {
  const out = /* @__PURE__ */ new Set();
  for (const k of KINDS2) {
    const x = own6(G, k)?.value ?? (k === "Object" ? Object : void 0);
    if (x) {
      out.add(x);
      if (typeof x === "function" && x.prototype) out.add(x.prototype);
    }
  }
  return [...out];
};
var kept = (o, k) => o === Function.prototype && k === "toString";
var look2 = (list3) => list3.map((o) => [o, new Map(ownKeys(o).map((k) => [k, own6(o, k)]))]);
var same = (a, b) => a === b || !!a && !!b && Object.is(a.value, b.value) && a.get === b.get && a.set === b.set;
var changes = (seen2) => seen2.flatMap(([o, was]) => {
  const keys = ownKeys(o), out = [];
  for (const k of keys) {
    const now2 = own6(o, k), old = was.get(k);
    if (!same(old, now2) && !kept(o, k)) out.push([o, k, old, now2]);
  }
  if (keys.length < was.size || out.length) {
    for (const [k, old] of was) if (!own6(o, k) && !kept(o, k)) out.push([o, k, old, void 0]);
  }
  return out;
});
var put2 = (o, k, d) => {
  try {
    if (d) set(o, k, d);
    else delete o[k];
  } catch {
  }
};
var drop = (G, k) => {
  try {
    return delete G[k];
  } catch {
    return false;
  }
};
function noted(G, f) {
  const before2 = names4(G), seen2 = look2(things(G)), mine = { G, names: [], patches: [], leave() {
    live.delete(mine);
    for (const k of mine.names.splice(0)) drop(G, k);
    for (const [o, k, was, now2] of mine.patches.splice(0).reverse()) if (same(own6(o, k), now2)) put2(o, k, was);
  } };
  try {
    f(mine);
  } finally {
    for (const k of ownKeys(G)) if (!before2.has(k)) mine.names.push(k);
    mine.patches = changes(seen2);
    if (mine.names.length || mine.patches.length) live.add(mine);
  }
  return mine;
}
function clear(G, f) {
  const back = cleared(G);
  try {
    return f();
  } finally {
    back();
  }
}
function cleared(G) {
  const held = [], parted = [];
  for (const p of live) if (p.G === G) for (const k of p.names) {
    const d = Object.getOwnPropertyDescriptor(G, k);
    if (d && drop(G, k)) held.push([k, d]);
  }
  for (const p of [...live].reverse()) if (p.G === G) {
    for (const [o, k, was, now2] of p.patches) if (same(own6(o, k), now2)) {
      put2(o, k, was);
      parted.push([o, k, now2]);
    }
  }
  return () => {
    for (const [o, k, d] of parted.splice(0).reverse()) put2(o, k, d);
    for (const [k, d] of held.splice(0)) try {
      Object.defineProperty(G, k, d);
    } catch {
    }
  };
}

// src/tags.js
var windows2 = /* @__PURE__ */ new WeakMap();
var made2 = /* @__PURE__ */ new WeakMap();
var { getOwnPropertyDescriptor: own7, defineProperty: defineProperty2, setPrototypeOf } = Object;
var CALLS = ["connectedCallback", "disconnectedCallback", "adoptedCallback", "attributeChangedCallback", "connectedMoveCallback", "formAssociatedCallback", "formDisabledCallback", "formResetCallback", "formStateRestoreCallback"];
var MOVES = { Node: "appendChild insertBefore replaceChild removeChild", Element: "innerHTML outerHTML insertAdjacentHTML insertAdjacentElement append prepend replaceChildren before after replaceWith remove", CharacterData: "before after replaceWith remove", ShadowRoot: "innerHTML", DocumentFragment: "append prepend replaceChildren" };
var NAME = /^[a-z][^A-Z\0\s/>]*-[^A-Z\0\s/>]*$/;
var KEPT = /^(annotation-xml|color-profile|font-face(-src|-uri|-format|-name)?|missing-glyph)$/;
function tags(G, doc, source2) {
  const registry = G?.customElements;
  if (!registry || !doc || !/\bcustomElements\b/.test(source2)) return () => {
  };
  let w = windows2.get(G);
  if (!w) windows2.set(G, w = { runs: [], known: /* @__PURE__ */ new Map(), undo: [] });
  const run2 = { doc, away: doc !== G.document, names: /* @__PURE__ */ new Map(), classes: /* @__PURE__ */ new Map(), waits: /* @__PURE__ */ new Map(), live: /* @__PURE__ */ new Set(), shadows: [], undo: [] };
  if (!w.runs.length) install(G, w);
  w.runs.push(run2);
  if (run2.away) away(G, run2);
  return () => {
    const i2 = w.runs.indexOf(run2);
    if (i2 < 0) return;
    w.runs.splice(i2, 1);
    while (run2.undo.length) run2.undo.pop()();
    if (!w.runs.length) while (w.undo.length) w.undo.pop()();
  };
}
var swap2 = (undo2, o, k, how, part = "value") => {
  const d = o && own7(o, k);
  if (!d?.configurable || typeof d[part] !== "function") return;
  const f = standFor(new Proxy(d[part], how), d[part]);
  defineProperty2(o, k, { ...d, [part]: f });
  undo2.push(() => {
    if (own7(o, k)?.[part] === f) defineProperty2(o, k, d);
  });
};
var birth = null;
function wake(el, d) {
  if (made2.has(el)) return;
  made2.set(el, d);
  const was = birth;
  birth = { el, C: d.C };
  try {
    Reflect.construct(d.C, []);
  } catch (e) {
    made2.set(el, { C: d.C, seen: [] });
    report(el, e);
  } finally {
    birth = was;
  }
}
var report = (el, e) => {
  const G = el.ownerDocument.defaultView;
  if (G?.document === el.ownerDocument) G.reportError?.(e);
};
var tell = (el, k, ...a) => {
  const d = made2.get(el), f = d?.C.prototype[k];
  if (typeof f !== "function" || k === "attributeChangedCallback" && !d.seen.includes(a[0])) return;
  try {
    Reflect.apply(f, el, a);
  } catch (e) {
    report(el, e);
  }
};
function start(el, d) {
  if (made2.has(el)) return;
  wake(el, d);
  for (const a of [...el.attributes]) tell(el, "attributeChangedCallback", a.name, null, a.value, a.namespaceURI);
}
function install(G, w) {
  const Real = G.HTMLElement, R2 = G.CustomElementRegistry.prototype, top = () => w.runs.at(-1), page = () => w.runs.find((r) => !r.away), fail = (text, name) => {
    throw new G.DOMException(`Failed to execute 'define' on 'CustomElementRegistry': ${text}`, name);
  };
  swap2(w.undo, G, "HTMLElement", { construct(Real2, a, T) {
    if (birth?.el && birth.C === T) {
      const { el: el2 } = birth;
      birth.el = null;
      return setPrototypeOf(el2, T.prototype);
    }
    const run2 = w.runs.find((r) => r.classes.has(T));
    if (!run2) return Reflect.construct(Real2, a, T);
    const d = run2.classes.get(T), el = run2.away ? run2.raw(d.name) : Reflect.construct(Real2, [], w.known.get(d.name));
    made2.set(el, d);
    return setPrototypeOf(el, T.prototype);
  } });
  function stand(name, d) {
    const S = class extends Real {
      constructor() {
        super();
        const d2 = page()?.names.get(name);
        if (d2) wake(this, d2);
        else setPrototypeOf(this, Real.prototype);
      }
    };
    for (const k of CALLS) if (k === "connectedCallback" || typeof d.C.prototype[k] === "function") S.prototype[k] = function(...a) {
      tell(this, k, ...a);
    };
    S.prototype.attributeChangedCallback = function(...a) {
      tell(this, "attributeChangedCallback", ...a);
    };
    S.prototype.disconnectedCallback = function(...a) {
      tell(this, "disconnectedCallback", ...a);
    };
    S.observedAttributes = d.seen;
    S.formAssociated = !!d.C.formAssociated;
    if (d.C.disabledFeatures) S.disabledFeatures = [...d.C.disabledFeatures].map(String);
    S.seen = d.seen;
    return S;
  }
  swap2(w.undo, R2, "define", { apply(f, self, a) {
    const run2 = top(), [n, C, how] = a, name = String(n);
    if (self !== G.customElements || !run2 || typeof C !== "function" || how?.extends !== void 0) return Reflect.apply(f, self, a);
    if (!NAME.test(name) || KEPT.test(name)) fail(`"${name}" is not a valid custom element name`, "SyntaxError");
    if (run2.names.has(name)) fail(`the name "${name}" has already been used with this registry`, "NotSupportedError");
    if (run2.classes.has(C)) fail("this constructor has already been used with this registry", "NotSupportedError");
    const d = { name, C, seen: [...typeof C.prototype.attributeChangedCallback === "function" && C.observedAttributes || []].map(String) };
    if (!run2.away) {
      const S = w.known.get(name);
      if (!S && G.customElements.get(name) || S && d.seen.some((k) => !S.seen.includes(k))) return Reflect.apply(f, self, a);
      run2.names.set(name, d);
      run2.classes.set(C, d);
      if (!S) {
        const S2 = stand(name, d);
        w.known.set(name, S2);
        Reflect.apply(f, self, [name, S2]);
      } else for (const el of run2.doc.querySelectorAll(name)) if (!made2.has(el)) {
        start(el, d);
        tell(el, "connectedCallback");
      }
    } else {
      run2.names.set(name, d);
      run2.classes.set(C, d);
      run2.look();
    }
    run2.waits.get(name)?.done(C);
  } });
  swap2(w.undo, R2, "get", { apply: (f, self, a) => top()?.names.get(String(a[0]))?.C ?? ((x) => [...w.known.values()].includes(x) ? void 0 : x)(Reflect.apply(f, self, a)) });
  swap2(w.undo, R2, "getName", { apply: (f, self, a) => top()?.classes.get(a[0])?.name ?? Reflect.apply(f, self, a) });
  swap2(w.undo, R2, "whenDefined", { apply(f, self, a) {
    const run2 = top(), name = String(a[0]), d = run2?.names.get(name);
    if (d) return Promise.resolve(d.C);
    if (!run2 || !NAME.test(name)) return Reflect.apply(f, self, a);
    if (!run2.waits.has(name)) {
      let done;
      const p = new Promise((r) => {
        done = r;
      });
      run2.waits.set(name, { p, done });
    }
    return run2.waits.get(name).p;
  } });
  swap2(w.undo, R2, "upgrade", { apply(f, self, a) {
    const run2 = top();
    Reflect.apply(f, self, a);
    if (run2) for (const el of [a[0], ...a[0].querySelectorAll("*")]) {
      const d = run2.names.get(el.localName);
      if (d) start(el, d);
    }
  } });
}
function away(G, run2) {
  const { doc, live: live4, shadows, undo: undo2 } = run2, here = (n) => (n?.nodeType === 9 ? n : n?.ownerDocument) === doc;
  const make3 = own7(G.Document.prototype, "createElement").value;
  run2.raw = (name) => Reflect.apply(make3, doc, [name]);
  run2.look = () => {
    if (!run2.names.size) return;
    for (const el of [...live4]) if (!el.isConnected) {
      live4.delete(el);
      tell(el, "disconnectedCallback");
    }
    const names5 = [...run2.names.keys()].join();
    for (const r of [doc, ...shadows]) if (r === doc || r.isConnected) {
      for (const el of r.querySelectorAll(names5)) if (!live4.has(el) && el.isConnected) {
        live4.add(el);
        start(el, run2.names.get(el.localName));
        if (live4.has(el)) tell(el, "connectedCallback");
      }
    }
  };
  const after = { apply(f, self, a) {
    const mine = run2.names.size && (here(self) || a.some(here)), r = Reflect.apply(f, self, a);
    if (mine) run2.look();
    return r;
  } };
  for (const [on, all4] of Object.entries(MOVES)) for (const k of all4.split(" ")) swap2(undo2, G[on]?.prototype, k, after, own7(G[on]?.prototype ?? {}, k)?.set ? "set" : "value");
  const born = { apply(f, self, a) {
    const r = Reflect.apply(f, self, a), d = here(self) && run2.names.get(r.localName);
    if (d) wake(r, d);
    return r;
  } };
  swap2(undo2, G.Document.prototype, "createElement", born);
  swap2(undo2, G.Document.prototype, "createElementNS", born);
  const copied = { apply(f, self, a) {
    const r = Reflect.apply(f, self, a);
    if (here(self) && self.nodeType !== 9 || self === doc) for (const el of [r, ...r.querySelectorAll?.("*") ?? []]) {
      const d = run2.names.get(el.localName);
      if (d) start(el, d);
    }
    return r;
  } };
  swap2(undo2, G.Node.prototype, "cloneNode", copied);
  swap2(undo2, G.Document.prototype, "importNode", copied);
  swap2(undo2, G.Element.prototype, "attachShadow", { apply(f, self, a) {
    const r = Reflect.apply(f, self, a);
    if (here(self)) shadows.push(r);
    return r;
  } });
  for (const k of ["setAttribute", "removeAttribute", "toggleAttribute"]) swap2(undo2, G.Element.prototype, k, { apply(f, self, a) {
    if (!made2.has(self) || !here(self)) return Reflect.apply(f, self, a);
    const name = String(a[0]).toLowerCase(), was = self.getAttribute(name), r = Reflect.apply(f, self, a), now2 = self.getAttribute(name);
    if (was !== null || now2 !== null) {
      if (k === "setAttribute" || was !== now2) tell(self, "attributeChangedCallback", name, was, now2, null);
    }
    return r;
  } });
}

// src/core.js
var same2 = (a, b) => Object.is(a, b) || a === b;
var FRAME = /(?:(?:\n|\\+n)[ \t]+at [^\n\\]*?|(?:^|\n|\\+n)[^\s\\"'@]*@[^\n\\]*?)(?:<anonymous>|&lt;anonymous&gt;|:\d+:\d+)\)*(?![,\d:)])/g;
var calm = (source2, x) => typeof x === "string" && /\bstack\b/.test(source2) ? x.replace(FRAME, "") : x;
var show = (v) => typeof v === "string" ? v : typeof v === "function" ? posing(() => String(v)) : typeof v === "object" && v !== null ? safeJson(v) : String(v);
var safeJson = (v) => {
  const seen2 = /* @__PURE__ */ new Set();
  const go = (x) => {
    if (typeof x === "string") return JSON.stringify(x);
    if (typeof x === "function") return "function";
    if (typeof x !== "object" || x === null) return typeof x === "bigint" ? x + "n" : Object.is(x, -0) ? "-0" : String(x);
    if (x.nodeType) return "<" + x.nodeName + ">";
    if (seen2.has(x)) return "(circular)";
    seen2.add(x);
    const list3 = (l, a, b) => a + l.map(go).join(",") + b;
    try {
      if (Array.isArray(x)) return list3(x, "[", "]");
      if (x instanceof Map) return "Map" + list3([...x], "[", "]");
      if (x instanceof Set) return "Set" + list3([...x], "[", "]");
      if (x instanceof Date || x instanceof RegExp || x instanceof Error) return String(x);
      return "{" + Object.keys(x).map((k) => k + ":" + go(deep(x[k]))).join(",") + "}";
    } finally {
      seen2.delete(x);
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
var odd2 = (text, v) => {
  const bare4 = (s) => plainSigns(String(s)).replace(/^\s*-(?=[\d.])/, "");
  return extra(bare4(text), bare4(v));
};
function writeNumber(x, lit) {
  if (lit.json && !Number.isFinite(x)) return null;
  if (isBig(x)) {
    const s2 = writeBig(x, lit.raw);
    return x < 0n && lit.tight ? `(${s2})` : s2;
  }
  let s = String(x);
  if (/e/.test(s) && !/e/i.test(lit.raw)) s = x.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20, maximumSignificantDigits: 17 }).replace(/^(-?)0?\./, "$10.");
  if (Number(s) !== x) s = String(x);
  const base = lit.raw.match(/^-?\s*(0([xob]))([\da-f_]+)$/i);
  if (base && Number.isInteger(x)) {
    const caps = /[A-F]/.test(base[3]) && !/[a-f]/.test(base[3]), d = Math.abs(x).toString({ x: 16, o: 8, b: 2 }[base[2].toLowerCase()]).padStart(/^0|^[^_]{6}/.test(base[3]) ? base[3].replace(/_/g, "").length : 0, "0");
    s = (x < 0 ? "-" : "") + base[1] + (caps ? d.toUpperCase() : d);
  } else if (lit.raw.includes("_")) s = s.replace(/^(-?\d+)/, (m) => m.replace(/\B(?=(\d{3})+$)/g, "_"));
  return x < 0 && lit.tight ? `(${s})` : s;
}
function writeText(text, lit) {
  if (lit.kind === "tpl") return text.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  const q = lit.raw[0];
  return q + text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replaceAll(q, "\\" + q) + q;
}
var splice = (src, e) => e.more?.length ? [e, ...e.more].sort((a, b) => b.start - a.start).reduce((s, x) => s.slice(0, x.start) + x.text + s.slice(x.end), src) : src.slice(0, e.start) + e.text + src.slice(e.end);
var textFor = (text, lit) => lit.write ? lit.write(text) : lit.kind === "key" ? writeName(text, lit, (t) => writeText(t, { ...lit, raw: /^["']/.test(lit.raw) ? lit.raw : '"' })) : lit.kind !== "tpl" && lit.raw.slice(1, -1) === lit.value && !/[\\\n\r"'`]/.test(text) ? lit.raw[0] + text + lit.raw[0] : writeText(text, lit);
function spread2(e, key, text, first, lits) {
  const all4 = together(key, text, first, lits);
  if (!all4) return null;
  const made3 = [...all4].map(([id3, to]) => {
    const lit = lits[id3];
    return { lit, start: lit.start, end: lit.end, from: lit.value, to, before: lit.raw, text: typeof to === "number" ? writeNumber(to, lit) : textFor(to, lit) };
  });
  if (made3.some((m) => m.text === null)) return null;
  const own8 = made3.find((m) => m.lit === e.lit);
  return { ...e, text: own8.text, to: e.kind === "text" ? own8.to : e.to, more: made3.filter((m) => m !== own8), name: { key, from: String(key.v), to: text } };
}
function editFor(leaf, x, lits) {
  if (leaf.t === "lit") {
    const lit2 = lits[leaf.id];
    const text = writeNumber(x, lit2);
    return text === null ? null : { lit: lit2, start: lit2.start, end: lit2.end, text, from: leaf.v, to: x, kind: "number" };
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
  const lit = lits[goal.lit.id], e = { lit, start: lit.start, end: lit.end, text: lit.write ? lit.write(goal.text) : writeText(goal.text, lit), from: leaf.v, to: x, kind: "number", inText: true };
  return goal.key ? spread2(e, goal.key, goal.name, { id: lit.id, at: goal.at, to: goal.text }, lits) : e;
}
function execute(source2, code2, names5, values, rt, scope) {
  const all4 = [...rt ? [rt.as] : [], ...names5], body = "return (function () {" + code2 + "\n}).call(this)";
  const f = scope ? new Function("__scope", `with (__scope) return function (${all4.join()}) {${body}}`)(scope) : new Function(...all4, body);
  return f.call(void 0, ...rt ? [rt] : [], ...values);
}
var COMMON = ["undefined", "Object", "Array", "String", "Number", "Boolean", "Symbol", "BigInt", "JSON", "Map", "Set", "WeakMap", "WeakSet", "Promise", "RegExp", "Error", "TypeError", "RangeError", "NaN", "Infinity", "Reflect", "Proxy", "Intl", "parseInt", "parseFloat", "isNaN", "isFinite"];
var failure = (e) => {
  e = u(e);
  return e !== null && typeof e === "object" && "message" in e ? e : Object.assign(new Error("Uncaught " + show(e)), { thrown: e });
};
var plainRun = (source2, opts, clock) => apart(() => {
  const G = opts.window || globalThis, back = cleared(G), end = () => {
    r?.leave?.();
    left2?.leave();
    back();
  };
  let r, left2;
  try {
    left2 = noted(G, () => {
      r = plainly2(source2, opts, clock);
    });
    if (clock) {
      r.end = end;
      return r;
    }
  } catch (e) {
    end();
    throw e;
  }
  end();
  return r;
});
function plainly2(source2, opts, clock) {
  const whole2 = source2, page = opts.build?.page;
  if (page?.script) {
    opts = { ...opts, build: void 0, page: () => page.html(whole2) };
    source2 = page.script(whole2);
  }
  if (opts.own || opts.window && !opts.build && (/[.[]\s*['"`]?(document|(local|session)Storage)\b/.test(source2) || /\{[^{}]*\b(document|(local|session)Storage)\b[^{}]*\}\s*=/.test(source2))) try {
    source2 = ownTimers(source2, parse3(source2, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: true }), opts.own ?? ["document"]);
  } catch {
  }
  const env = opts.plainGlobals ? opts.plainGlobals(void 0, whole2) : { ...opts.globals || {} };
  const logs = [];
  let seed = 49734321;
  const start2 = opts.now ?? 17672256e5, now2 = () => start2 + Math.floor((clock ?? opts.time)?.now() ?? 0);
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
  const all4 = { console: con, Math: math, Date: D2, setTimeout: quiet(globalThis.setTimeout), setInterval: quiet(globalThis.setInterval), requestAnimationFrame: quiet(globalThis.requestAnimationFrame), ...env, ...opts.build?.env() };
  const linked = Object.values(all4).find((x) => x?.w && x.mods)?.w;
  if (opts.window && env.document) {
    const v = views(opts.window, env);
    if (linked) Object.assign(linked, v);
    else Object.assign(all4, v);
  }
  if (clock) {
    for (const k of NAMES) if (linked && clock[k]) linked[k] = clock[k];
  }
  if (clock) {
    for (const k of NAMES) if (clock[k] && typeof clock.G[k] !== "undefined" && (env[k] === void 0 || env[k] === clock.G[k])) all4[k] = clock[k];
  }
  if (clock) clock.root = all4.__root;
  delete all4.__html;
  delete all4.__root;
  delete all4.__play;
  let value, error = null, ends = () => {
  };
  const G = opts.window, onload = G?.onload, held = G?.EventTarget && env.document?.querySelectorAll ? stage(G, env.document, source2, all4, opts.build ? null : opts.page?.() ?? "", opts.root) : null, given3 = held?.env ?? all4;
  if (held?.scope) {
    for (const k of COMMON) if (!(k in given3) && source2.includes(k) && k !== "undefined") given3[k] = globalThis[k];
  }
  if (G) G.onload = null;
  const W = G || globalThis, own8 = ["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame", "requestIdleCallback", ...clock ? ["clearTimeout", "clearInterval", "clearImmediate", "cancelAnimationFrame", "cancelIdleCallback"] : []].filter((k) => typeof W[k] === "function").map((k) => put(W, k, { writable: true, enumerable: true, value: (clock ? clock[k] : quiet(W[k])) ?? W[k] })), free = () => {
    while (own8.length) own8.pop()();
  };
  try {
    const code2 = opts.build ? opts.build.plain(source2) : source2.replace(/^#!/, "//");
    ends = tags(G, env.document, code2);
    value = execute(source2, (held?.first ?? "") + code2, Object.keys(given3), Object.values(given3), null, held?.scope);
    env.__play?.();
    if (held) held.start(G.onload);
    else if (typeof G?.onload === "function") G.onload({ type: "load" });
  } catch (e) {
    error = failure(e);
  } finally {
    free();
    if (!clock) {
      held?.leave();
      ends();
    }
    if (G) G.onload = onload;
  }
  return { leave: clock && (() => {
    held?.leave();
    ends();
  }), value: show(value), logs, error: error && String(error.message), html: env.__html?.(), page: () => env.__html?.() };
}
var Program = class _Program {
  constructor(source2, opts, clock, most2) {
    this.source = source2;
    this.opts = opts;
    this.clock = clock;
    this.error = null;
    this.logs = [];
    const x = opts.explain, b = opts.build, c = b ? b.traced(source2, !!x) : compile(source2, !!x, x ? null : opts.page?.() ?? null);
    this.lits = c.lits;
    this.code = c.code;
    this.ast = c.ast;
    opts.reset?.(source2);
    const env = { ...x ? x.globals(c.ast) : opts.globals, ...b?.env() };
    if (clock && env.__root) clock.root = env.__root;
    const off3 = (x || opts.aside) && opts.window?.EventTarget && env.document?.querySelectorAll;
    const unname = tags(opts.window, env.document ?? opts.window?.document, c.code);
    const r = createRuntime(c.lits, { aside: off3 ? desk(opts.window, env.document) : null, carries: x && ((n) => x.all ? n instanceof N : n instanceof N && !onlyLabels(n)), source: source2, home: c.home, sites: c.sites, name: c.name, temps: c.temps, clock, text: c.text, acts: c.acts, maxLoops: most2?.loops ?? opts.maxLoops, maxCalls: most2?.calls, now: opts.now, time: opts.time, window: opts.window, onLog: (k, a) => {
      if (r.phase.done) r.phase.late = true;
      this.logs.push(...a.map(show));
      if (opts.console) (opts.console[k] || opts.console.log)(...a);
    } });
    let left2 = null, lent = null;
    this.outputs = r.outputs;
    this.blind = r.blind;
    this.phase = r.phase;
    this.dispose = () => {
      lent?.();
      lent = null;
      left2?.leave();
      r.dispose();
      unname();
    };
    if (x) Object.assign(this, addLabels(r, { sites: c.sites, marks: c.marks, force: x.force }), { sites: c.sites, page: env.document });
    r.page(env.document, env);
    if (b?.page) r.printed(b.page.spots(env.__root ?? opts.root), c.spots.first);
    delete env.__root;
    const G = opts.window, onload = G?.onload, began = Date.now();
    try {
      if (G) G.onload = null;
      if (off3) {
        const back = [named(G, env.document, source2, opts.root).lend(), r.aside.handlers(source2)];
        lent = () => back.forEach((f) => f());
      }
      let v;
      noted(G || globalThis, (own8) => {
        left2 = own8;
        v = execute(source2, c.code, Object.keys(env), Object.values(env), r.rt);
        r.start(G?.onload);
      });
      opts.play?.(this);
      this.traced = v;
      this.value = deep(v);
      this.#returned(v, "return", r.record);
    } catch (e) {
      this.error = failure(e);
    } finally {
      if (G) G.onload = onload;
      if (!clock) {
        lent?.();
        lent = null;
      }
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
    const calmly = (x) => calm(this.source, x);
    if (calmly(p.value) !== calmly(show(this.value))) return `it returns ${p.value.slice(0, 60)}`;
    if (p.logs.length !== this.syncLogs.length || p.logs.some((x, i2) => calmly(x) !== calmly(this.syncLogs[i2]))) return "its printed output differs";
    if (p.html !== void 0 && calmly(p.html) !== calmly(this.syncHtml)) return "its page differs";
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
    const all4 = [...this.outputs.values(), ...this.blind.values()].filter((o) => o.kind === old.kind && o.name === old.name && show(o.value) === was && from2(o) === lits);
    const bare4 = (n) => {
      const p = n instanceof N ? flat(str(n)) : [];
      return p.length === 1 && (p[0].t === "lit" || p[0].t === "fmt" && p[0].plain && p[0].num.t === "lit");
    };
    return all4.find((o) => o.site === old.site) || (old.kind === "text" && bare4(old.node) ? all4.find((o) => bare4(o.node)) : void 0);
  }
  /** How many outputs really move if this number changes. */
  #reach(c) {
    const id3 = c.lit.id, outs = [...this.outputs.values()].filter((o) => o.node);
    if (c.leaf && (c.leaf.t === "lit" || c.leaf.data) && outs.length <= 400) return outs.filter((o) => moves(o.node, c.leaf, c.to)).length;
    if (!this.reach) {
      this.reach = /* @__PURE__ */ new Map();
      for (const o of this.outputs.values()) if (o.node) for (const i2 of allLits(o.node)) this.reach.set(i2, (this.reach.get(i2) || 0) + 1);
    }
    return this.reach.get(id3) || 1;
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
      if (Number.isNaN(t) || typeof value !== "number" && (odd2(value, n.v) || !Number.isFinite(n.v) && /\d/.test(value) && /[a-z]/i.test(value))) return { goals: [], list: [], out, reason: unread(String(value)), kind: "number" };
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
    const start2 = !real2.length && found.list.find((c) => c.lit.nil && c.from === 0 && !empty2(n, c.leaf, true, kids));
    if (start2) {
      const where = place(this.source, start2.lit);
      return { goals, out, list: [], where, reason: `This comes from an empty list, so there is nothing to change yet. The ${start2.lit.raw} on ${onLine(where)} is only what \`reduce\` starts from, and changing it would throw off every later answer.`, kind: "formula" };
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
      const same3 = caption(this.ast, this.lits, c, n, this.opts.locked || (() => false)), soft = !same3 && onlyPicked(c, n);
      c.works = !!(same3 || soft);
      if (same3) {
        const where = place(this.source, same3);
        c.no = { kind: "caption", where, reason: `This is only a caption. The program uses ${snippet(where.text)} on ${onLine(where)}, and that would stay as it is.` };
      } else if (soft) c.no = this.#silly(soft.why, c, soft);
    }
    return { goals, out, ...found, list: [...fair.filter((c) => !c.works), ...fair.filter((c) => c.works)] };
  }
  #silly(why2, c, more3) {
    return { kind: "formula", reason: says[why2](nameLit(this.source, /^(power|other|floor|counter|tally|sum|product|fold|bottom|memo|split|whole|start|spot|loop)$/.test(why2) ? { ...c.lit, label: "" } : c.lit), more3, ([a, b]) => snippet(this.source.slice(a, b))), where: place(this.source, c.lit), silly: true, .../^(whole|list)$/.test(why2) && { sure: true } };
  }
  /** Rank every literal change that meets one of these goals. */
  solve(goals, root3) {
    const list3 = [], seen2 = /* @__PURE__ */ new Set(), today = goals.filter((g) => clocked(g.num || g.lit, this.opts.now ?? 17672256e5));
    if (today.length) goals = goals.filter((g) => !today.includes(g));
    for (const g of goals) {
      if (g.lit) {
        const lit = this.lits[g.lit.id];
        let c = { lit, start: lit.start, end: lit.end, text: g.key ? "" : textFor(g.text, lit), from: lit.value, to: g.text, kind: "text", guess: g.guess, ...g.date && { date: true, node: g.lit, cost: g.cost || 0 } };
        if (g.key) c = spread2(c, g.key, g.name, { id: lit.id, at: g.at, to: g.text }, this.lits);
        if (c) list3.push(c);
        continue;
      }
      if (g.leaf) {
        const e = editFor(g.leaf, g.to, this.lits), c = e && { ...e, leaf: g.leaf, guess: g.guess, role: e.lit.role }, fed = c ? flat(root3).filter((p) => g.leaf.t === "lit" ? allLits(p).has(g.leaf.id) : leaves(p).includes(g.leaf)) : [];
        if (c) list3.push({ ...c, goal: fed.find((p) => fakes(c, p)) });
        continue;
      }
      for (const leaf of leaves(g.num)) {
        const id3 = leaf.t === "lit" ? leaf.id : leaf;
        if (seen2.has(id3)) continue;
        const x = solveLeaf(g.num, leaf, g.target, g.accept);
        if (x === null || x === leaf.v || g.whole && Number.isInteger(leaf.v) && !Number.isInteger(x)) continue;
        let e = editFor(leaf, x, this.lits);
        const key = e && leaf.t === "lit" && (g.key || keysFrom(g.num, leaf)[0]);
        if (key) e = spread2(e, key, String(x), { id: leaf.id, to: x }, this.lits);
        if (e) {
          seen2.add(id3);
          list3.push({ ...e, leaf, goal: g.num });
        }
      }
    }
    const locked = this.opts.locked || (() => false);
    const counted = list3.length > 0 && list3.every((c) => c.lit.role === "loop");
    const looped = [];
    for (let i2 = list3.length; i2--; ) if (list3[i2].lit.role === "loop") looped.unshift(...list3.splice(i2, 1));
    const held = (c) => [c, ...c.more || []].filter((e) => locked(e.lit)), free = list3.filter((c) => !held(c).length), loops = looped.filter((c) => !held(c).length);
    for (const c of [...free, ...loops]) Object.assign(c, { role: c.inText ? !c.leaf.data && /[<>{:=]/.test(c.lit.value) && c.lit.kind === "tpl" ? "formula" : "data" : c.lit.role, label: c.lit.label, reach: this.#reach(c), depth: c.leaf || c.node ? depth(root3, c.leaf || c.node) : 0, before: c.lit.raw });
    return { list: [...rank(free.filter((c) => c.kind === "number" || c.date)), ...free.filter((c) => c.kind === "text" && !c.date)], counted, loops, clocked: today.length > 0 && !list3.length, lockedOut: list3.length > free.length ? list3.flatMap(held).map((c) => c.lit) : null };
  }
  /** Is this number part of a method, such as the 1 that the Game of Life writes for a cell that is born? A price or a rate can
   *  be used everywhere as well, but then its trail says what every output becomes. A rule of a method changes outputs that
   *  its trail doesn't lead to, or not to what they became, or it makes most of what is shown say one and the same. Gives how many others changed, or 0 when it isn't one. */
  #method(c, key, before2, after) {
    if (c.kind !== "number" || c.inText || c.leaf?.t !== "lit" || !c.lit.state && c.lit.role !== "formula" || before2.size < 6 || before2.size > 2e3) return 0;
    const changed2 = [...before2].filter(([k, v]) => k !== key && after.get(k) !== v).map(([k]) => k), others = before2.size - 1;
    if (changed2.length < 4 || !c.lit.state && changed2.length * 2 <= others) return 0;
    const site3 = this.outputs.get(key)?.site;
    if (c.lit.state && changed2.length * 2 > others && [...this.outputs.values()].some((o) => o.site === site3 && show(o.value) === String(c.to))) return changed2.length;
    let odd3 = 0, left2 = 60;
    for (const k of changed2) {
      if (!left2--) break;
      const n = this.outputs.get(k)?.node;
      if (!n || show(replay(n, c.leaf, c.to)) !== after.get(k)) odd3++;
    }
    return odd3 && (c.lit.state || odd3 * 2 > Math.min(changed2.length, 60)) ? changed2.length : 0;
  }
  /** For pins.js, which looks for several numbers at once. */
  matches(out, value, was) {
    return this.#matches(out, value, was);
  }
  snapshot() {
    return this.#snapshot();
  }
  back() {
    return this.#back();
  }
  /** What was asked for, as it will be displayed. */
  #matches(out, value, was) {
    if (!out) return false;
    const v = out.value;
    if (typeof v === "number") {
      return v === (typeof value === "number" ? value : odd2(value, v) ? NaN : typedNumber(value));
    }
    if (isBig(v)) return v === typedBig(value);
    if (v === String(value)) return true;
    if (extra(String(value), v)) return false;
    const left2 = out.node ? textGoals(out.node, String(value)) : [];
    return left2.length > 0 && left2.every((g) => g.num && g.fair !== false && g.accept(g.num.v)) || was !== void 0 && v !== was && zeros(out.node, v, String(value));
  }
  // ---- saying why not ----
  /** The same program run off to one side with labels on. Null when that isn't safe or doesn't work. */
  #labelled(source2 = this.source, force, clock, empty3, all4) {
    const o = this.opts;
    if (o.verify === false || o.noExplain?.(source2)) return null;
    if (!force && !empty3 && source2 === this.source && this.explained !== void 0) return this.explained;
    const quiet = () => 0;
    const globals = (ast) => {
      const env = { ...!clock && { setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet }, ...o.plainGlobals ? o.plainGlobals(empty3, source2) : {} };
      delete env.__html;
      if (!o.plainGlobals) for (const [k, v] of Object.entries(o.globals || {})) {
        const at3 = firstUse(ast, k);
        env[k] = at3 ? label(v, { kind: "outside", at: at3 }) : v;
      }
      return env;
    };
    let p = null;
    try {
      p = clear(o.window || globalThis, () => new _Program(source2, { ...o, explain: { force, globals, all: all4 }, page: void 0, reset: void 0, ran: void 0, html: void 0, console: void 0 }, clock, this.#most(source2)));
      if (!clock) p.dispose();
      if (p.error instanceof TooLong) return null;
    } catch {
    }
    if (!force && !empty3 && source2 === this.source) this.explained = p;
    return p;
  }
  /** A run with labels for xray.js, never the kept one. `force` holds checks to other answers. In it every text is an output, also one with nothing
   *  from the source in it. Null when it can't be done off to one side. */
  labelled(source2 = this.source, force = /* @__PURE__ */ new Map()) {
    return this.#labelled(source2, force, void 0, void 0, true);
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
    const because2 = attempt6(() => this.#why(target, value, kind === "formula"));
    return kind !== "formula" || ["count", "date", "random", "lost", "outside", "comparison", "name"].includes(because2?.kind) || because2?.sure ? because2 : null;
  }
  /** The same for a dragged shape: `build` finds the number to move in a program, `to` says where it should go, `lit` is the number being changed. */
  whyMove(build, to, tol, lit) {
    return attempt6(() => this.#whyMove(build, to, tol, lit));
  }
  #whyMove(build, to, tol, lit) {
    const own8 = build(this);
    if (own8?.d >= LOST) return { kind: "much", reason: MUCH };
    const p = this.#labelled(), n = p && build(p);
    if (!(n instanceof N) || typeof n.v !== "number" || u(own8) !== n.v) return null;
    const target = to(n.v), goal = { num: n, target, accept: (x) => Math.abs(x - target) <= tol }, { list: list3, lockedOut } = this.solve([goal], n);
    if (!list3.length && lockedOut) return lockedReason(this.source, lockedOut);
    const c = lit && list3.find((c2) => c2.lit.id === lit.id);
    if (c) return this.#flip(c, (q) => Math.abs(u(build(q)) - target) <= tol * 1.5);
    const fake = list3.length > 0 && unwritten(own8) && list3.every((c2) => fakes(c2, own8));
    if (fake) {
      const because2 = why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, fake });
      return because2 && because2.kind !== "none" && because2.kind !== "unknown" ? because2 : { kind: "formula", reason: "This is worked out from a count or another value that is not written in your code, so there is no number here to drag." };
    }
    if (list3.length && !lit) return null;
    return why(this.source, n, void 0, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, only: lit?.id });
  }
  #flip(c, works3, key, asked2) {
    if (this.clock) return null;
    const src = splice(this.source, c), a = this.#labelled(), b = a && this.#labelled(src);
    return b ? flipped(this.source, c, a, b, (force) => this.#labelled(src, force), (q) => !!q && !q.error && works3(q), key, asked2) : null;
  }
  /** Would changing this name hurt? It must not swallow another one, or leave behind code that still uses the old one. */
  #misnamed(c, p, key, before2, after) {
    const { from: from2, to } = c.name, no = (reason, at3) => ({ kind: "name", reason, ...at3 ? { where: place(this.source, at3) } : {} });
    if (taken(c.name.key, to)) return no(`There is already a \u201C${to}\u201D here, so this would make two into one.`);
    const same3 = p && before2.size === after.size && [...before2.keys()].every((k) => after.has(k));
    if (same3) {
      const [a, b] = [new Map(before2), new Map(after)];
      a.delete(key.was);
      b.delete(key.now);
      if (onlyRenamed(a, b, from2, to)) return null;
    }
    const spots2 = written4(this, [from2, to], new Set([c, ...c.more].map((e) => e.lit.id))).filter((w2) => this.source.slice(w2.start, w2.end).includes(w2.name));
    const w = spots2.find((w2) => w2.name === from2) || p && spots2[0];
    if (w) {
      const at3 = place(this.source, w);
      return w.name === from2 ? no(`\u201C${from2}\u201D is also used by name in \`${at3.text.replace(/`/g, "'").slice(0, 60)}\` (${onLine(at3)}), so changing it here would break that.`, w) : no(`\u201C${to}\u201D already means something in \`${at3.text.replace(/`/g, "'").slice(0, 60)}\` (${onLine(at3)}), so using it here would change other things.`, w);
    }
    return !p || same3 ? null : no(`Changing \u201C${from2}\u201D would also change how many things are shown.`);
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
    const g = this.#edit(target, value, how), end = this.#end(), next3 = (x) => within(end, () => g.next(x));
    let ran = false;
    try {
      let s = next3();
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
        s = next3(x);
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
  async #later(target, value, { was, out: seen2, signal = {}, ...how } = {}) {
    const old = this.find(target) || seen2, G = this.opts.window || globalThis;
    if (old && (same2(old.value, value) || show(old.value) === String(value))) return this.edit(target, value);
    if (old && !old.late && !this.clock && !this.late && !this.opts.window && !this.opts.html && (was === void 0 || was === show(old.value))) return { ...this.edit(target, value, how), settled: true };
    const end = this.#end();
    if (was === void 0 && old) was = show(old.value);
    let steps = LIMITS2.steps, base = null, last2 = this;
    const follow3 = async (source2, from2, until2, strict = true) => {
      if (last2 !== from2) last2.dispose();
      const clock = new Clock(G, { root: this.opts.root });
      const p = signal.now = last2 = within(end, () => from2.rerun(source2, clock));
      p.after = p.error ? { errors: [], steps: 0, quiet: true } : await settle(clock, { steps, until: Math.min(until2, end), strict, signal });
      p.lateHtml = this.opts.html?.();
      this.opts.ran?.();
      return p;
    };
    const check = async (p) => {
      if (this.opts.verify === false || this.opts.skipCheck?.(p.source)) return null;
      const clock = new Clock(G, { heard: p.clock?.told, plain: true });
      let q;
      try {
        const one2 = this.opts.build?.page?.script, own8 = this.opts.window && (!this.opts.build || one2) ? [...NAMES, ...spoken(this.opts.window.document)] : NAMES;
        q = one2 ? plainRun(p.source, { ...this.opts, own: own8 }, clock) : plainRun(ownTimers(p.source, p.ast, own8), this.opts, clock);
        const logs = p.logs.length, first = p.mismatch(q);
        if (first || p.error) return first;
        const end2 = await settle(clock, { steps, until: Math.min(Date.now() + LIMITS2.one, end), strict: true, signal });
        if (clock.told.astray) return "it watches other parts of the page";
        if (end2.errors.join("\n") !== p.after.errors.join("\n")) return end2.errors.length ? "the plain program failed later: " + end2.errors[0] : "only the traced program failed later: " + p.after.errors[0];
        if (end2.steps !== p.after.steps || end2.quiet !== p.after.quiet) return "it waits a different number of times";
        if (q.logs.length !== logs || q.logs.some((x, i2) => calm(p.source, x) !== calm(p.source, p.logs[i2]))) return "what it prints later differs";
        const html = q.page();
        if (html !== void 0 && calm(p.source, html) !== calm(p.source, p.lateHtml)) return "its page differs later";
        return null;
      } finally {
        clock.stop();
        q?.end();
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
      const moving = async () => {
        await base.#labelLater(steps, signal, end);
        const p = base.explained, e = p && old && [...p.outputs.values(), ...p.blind.values()].reverse().find((o) => o.key === old.key || o.site === old.site && o.kind === old.kind), r = e && attempt6(() => restless(this.source, e.node));
        return r ? done(base.#no(r)) : no("moving");
      };
      if (!out) return base.after.quiet ? old?.late ? no(old.used ? "used" : "outside", "late") : no("gone") : old && !old.el ? no("endless", "late") : moving();
      if (was !== void 0 && show(out.value) !== was) return base.after.quiet ? no("differs") : moving();
      if (this.offers && this.offers.key === (old?.key ?? target)) base.offers = { ...this.offers, key: out.key };
      const g = base.#edit(out.key, value, how), next3 = (x) => within(end, () => g.next(x));
      let s = next3();
      while (!s.done) {
        const { from: from2, source: source2, check: p, labels, back } = s.value;
        let x = null;
        if (p) x = await check(p);
        else if (back) {
          s = next3(await follow3(this.source, base, Date.now() + LIMITS2.one));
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
        s = next3(x);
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
    const clock = new Clock(this.opts.window || globalThis, { heard: this.clock?.told });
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
    if (same2(out.value, value) || show(out.value) === String(value)) return { ok: true, unchanged: true, source: this.source, program: this, choices: [], also: [], note: "" };
    const unknown = { kind: "unknown", reason: typeof out.value === "boolean" ? "This is a yes/no answer, so there is no single number to change." : "This did not come from a number or text in your code that Backwrite can find." };
    const { goals, list: list3, reason, kind, lockedOut, silly, where } = out.node ? this.options(target, value) : { goals: [], list: [] }, mode = this.opts.choose;
    const own8 = pick !== void 0 && this.offers?.source === this.source && this.offers.key === out.key && this.offers.value === String(value) ? this.offers.list[pick] : void 0;
    if (!list3.length && !own8) {
      const ran2 = { n: 0 }, found2 = !lockedOut && !silly && mode === void 0 && !/^(date|number)$/.test(kind) && (yield* this.#guess(out, value, goals, [], ran2));
      if (found2) return found2;
      const near3 = out.node && !lockedOut && !reason && !out.blind && (yield* this.#nearest(out, value, ran2));
      let back2 = ran2.n ? yield { back: true } : this;
      yield { labels: true };
      const seen2 = !out.node ? this.why(target, value) || unknown : lockedOut ? lockedReason(this.source, lockedOut) : (!silly || unwritten(out.node)) && this.#cause(kind, target, value) || (reason ? { reason, kind, ...where && { where } } : out.blind ? unknown : { kind: "none", reason: near3 || NONE2 });
      const because3 = near3 && seen2.unsure ? { kind: "none", reason: near3 } : seen2;
      const { reads: reads2, ...no } = /^(several|none|unknown)$/.test(because3.kind) && !because3.sure && this.#home(out, value, ran2) || because3;
      const choices = lockedOut ? [] : reads2 === void 0 ? offers(out.value, value, ran2.home ? [ran2.home] : []) : yield* this.#reading(out, reads2);
      if (reads2 !== void 0) back2 = yield { back: true };
      return { ...this.#no(no), ...choices.length && { choices }, program: back2 };
    }
    if (!own8 && mode === "ask" && pick === void 0 && (list3.length > 1 || list3[0].works)) return { ok: false, ask: true, reason: list3.length > 1 ? "More than one change would work. Pick one." : list3[0].no.kind === "caption" || list3[0].lit.role === "loop" ? `${list3[0].no.reason} Pick it if that is what you mean.` : "Only a number inside a formula could do this. Pick it if that is what you mean.", choices: list3, source: this.source, program: this };
    const goal = own8?.reads ?? value, tries = own8 ? [own8] : pick !== void 0 ? [list3[pick]].filter(Boolean) : typeof mode === "function" ? [mode(list3)].filter(Boolean) : list3.filter((c, i2) => !c.works && list3.findIndex((o) => o.start === c.start && o.text === c.text) === i2).slice(0, 8);
    const only = pick !== void 0 || typeof mode === "function" ? [] : list3.filter((c) => c.works).slice(0, 3);
    tries.push(...only);
    const before2 = this.#snapshot(), tried = [], ran = { n: 0 };
    const does = [];
    let why2 = "", because2 = null, fails = null, broke = null, soft = null;
    let kept2 = null, moved = false, slowed = false;
    const until2 = Date.now() + 2500, near2 = (c) => (o) => o !== c && (o.score === void 0 ? c.score === void 0 : Math.abs(o.score - c.score) < 1);
    for (const c of tries) {
      if (kept2) {
        if (Date.now() > kept2.until || late() || only.includes(c)) break;
        if (!near2(kept2.c)(c)) continue;
        moved = true;
      }
      if (past(until2) || late()) {
        const back2 = yield { back: true };
        return { ...this.#no({ kind: "slow", reason: SAYS.slow }), program: back2 };
      }
      let edit = c, p, ok = false, key = out.key;
      for (let round = 0; round < 4 && edit && (!round || !past(until2)); round++) {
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
        if (own8?.reads !== void 0) {
          ok = !!now2 && show(now2.value) === goal;
          break;
        }
        if (this.#matches(now2, goal, out.value)) {
          ok = true;
          break;
        }
        const reads2 = (q) => [...q.outputs.values()].filter((o) => o.site === out.site && o.kind === out.kind && o.key !== key && o.node && this.#matches(o, value));
        const there = reads2(p), elsewhere = there.length > reads2(this).length && there.find((o) => allLits(o.node).has(c.lit.id));
        if (elsewhere) {
          ok = true;
          key = elsewhere.key;
          break;
        }
        edit = now2?.node && c.leaf?.t === "lit" && c.lit.role !== "loop" ? p.options(out.key, value).list.find((o) => o.lit.id === c.lit.id) : null;
      }
      if (!ok) {
        if (c.name) because2 ||= this.#misnamed(c, null);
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
        because2 ||= no;
        continue;
      }
      const wide2 = !own8 && pick === void 0 && typeof mode !== "function" && this.#method(c, out.key, before2, after);
      if (wide2) {
        c.works = true;
        c.no = { kind: "formula", where: place(this.source, c.lit), sure: true, reason: `Changing ${nameLit(this.source, c.lit)} to ${c.text} would do that, but it is part of how the answers are worked out: ${wide2} of the ${before2.size - 1} other things shown would change with it.` };
        soft ||= c;
        does.push(c);
        continue;
      }
      const { also, note: rest2 } = compare(before2, after, out.key, key), loses = also.some((a) => a.to === void 0), says2 = show(p.find(key).value);
      const note2 = [own8 || typeof value !== "string" || typeof p.find(key).value !== "string" || says2 === value ? "" : `The program writes this as \u201C${says2.trim()}\u201D.`, rest2].filter(Boolean).join(" ");
      if (kept2 && loses) continue;
      const close2 = list3.filter((o) => o !== c && o.score !== void 0 && c.score !== void 0 && Math.abs(o.score - c.score) < 0.5).length > 0;
      const r = { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw, ...c.more?.length ? { more: c.more.map((e) => {
        const l = p.lits[e.lit.id];
        return { id: l.id, label: l.label, start: l.start, end: l.end, before: e.before, after: l.raw };
      }) } : {} }, ...own8 ? { choices: [], chosen: -1, ...own8.reads !== void 0 && { reads: own8.reads } } : { choices: list3, chosen: list3.indexOf(c) }, close: close2, also, note: note2, key, moved: key !== out.key };
      if (!loses || this.took > 100 || !tries.slice(tries.indexOf(c) + 1).some((o) => near2(c)(o) && !only.includes(o))) return r;
      kept2 = { c, r, until: Math.min(until2, Date.now() + 500) };
    }
    if (kept2) return moved ? { ...kept2.r, program: yield { from: this, source: kept2.r.source } } : kept2.r;
    if (soft && !why2 && !because2) {
      for (const aside2 of mode !== void 0 ? [] : [...tries.length > only.length ? [false] : [], ...soft.no.kind !== "caption" ? [true] : []]) {
        const found2 = yield* this.#guess(out, value, goals, list3, Object.assign(ran, { aside: aside2 }));
        if (found2) return found2;
      }
      const back2 = yield { back: true };
      yield { labels: true };
      const { silly: silly2, sure, ...no } = soft.no, reason2 = does.length > 1 ? several(no.reason) : no.reason, choices = does.filter(neat);
      return { ...this.#no(!sure && soft.no.kind !== "caption" && this.#cause("formula", target, value) || { ...no, reason: reason2, ...choices.length && { choices } }), program: back2 };
    }
    const found = !why2 && !because2 && mode === void 0 && pick === void 0 && (yield* this.#guess(out, value, goals, list3, ran));
    if (found) return found;
    const slow = late() || slowed, soon = Math.min(until2, Date.now() + 1500);
    for (const c of why2 || because2 ? [] : tries.slice(0, 3).filter((c2) => c2.lit.role !== "loop")) if (Date.now() < soon && (because2 = within(soon, () => attempt6(() => this.#flip(c, (q) => this.#matches(q.find(out.key), value), out.key, value))))) break;
    const back = yield { back: true };
    if (!because2 && !why2 && !slow && this.opts.held?.()) {
      for (const c of tries.slice(0, 3)) if (attempt6(() => this.#matches(this.#labelled(splice(this.source, c), void 0, void 0, true)?.find(out.key), value))) {
        because2 = { kind: "saved", where: place(this.source, c), reason: `Changing ${nameLit(this.source, c.lit)} would do that, but this page has saved a copy of it, and shows what it saved instead of what the code says.` };
        break;
      }
    }
    if (!because2 && !why2 && broke && !tries.every((c) => c.guess)) because2 = { kind: "moved", where: place(this.source, broke.c), reason: `Changing ${nameLit(this.source, broke.c.lit)} to ${broke.c.text} makes the program fail: \u201C${broke.p.error.message}\u201D.` };
    if (!because2 && !why2 && tries.every((c) => c.guess)) because2 = this.#home(out, value, ran) || ((w) => w?.unsure ? null : w)(this.why(target, value));
    if (!because2 && !why2) {
      const w = this.why(target, value);
      because2 = w?.sure ? w : fails;
    }
    const close = own8 || why2 ? [] : offers(out.value, value, tried);
    if (because2) return { ok: false, ...close.length && { choices: close }, ...because2, source: this.source, program: back };
    if (!why2 && slow) return { ok: false, kind: "slow", reason: SAYS.slow, source: this.source, program: back };
    return { ok: false, kind: why2 ? "unsafe" : "moved", reason: why2 || attempt6(() => whyNot(out.node, out.value, value, tried, (l) => nameLit(this.source, l))) || "Changing the code to do that would also move something this output depends on, so it cannot reach that value.", ...close.length && { choices: close }, source: this.source, program: back };
  }
  /** Changes that the trail doesn't lead to. Each is only a guess: it counts when the whole output then reads exactly as asked, and nothing else is lost. */
  *#guess(out, value, goals, list3, ran) {
    const old = String(out.value), text = String(value), before2 = this.#snapshot(), locked = this.opts.locked || (() => false), until2 = Date.now() + 1200, done = new Set(list3.map((c) => c.start + ":" + c.text));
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
      return { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw }, choices: [c, ...list3], chosen: 0, close: false, also, note: note2, key: out.key, moved: false };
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
      const more3 = out.node && attempt6(() => {
        const goals2 = follow(out.node, text, textGoals);
        return this.solve(goals2, out.node).list.filter((c) => !c.more?.length && !fakes(c, c.goal) && honest(c));
      }) || [];
      for (const c of more3.slice(0, 5)) {
        const r = yield* attemptOne(c);
        if (r) return r;
      }
    }
    const read4 = reader(old, text), want = read4(text);
    const feeds = [...new Set(goals.map((g) => g.num).filter(Boolean))].slice(0, 2).flatMap((num2) => leaves(num2).filter((l) => l.t === "lit").map((leaf) => {
      const lit = this.lits[leaf.id];
      return { kind: "number", leaf, lit, from: leaf.v, role: lit.role, num: num2 };
    }));
    if (Number.isFinite(want) && Number.isFinite(read4(old))) for (const c of feeds.filter((c2, i2) => chosen(c2) && !fakes(c2, c2.num) && honest(c2) && feeds.findIndex((o) => o.lit === c2.lit) === i2).slice(0, 4)) {
      const h = hunt2(c.from, read4(old), want);
      let s = h.next();
      while (!s.done && Date.now() < until2) {
        const p = yield* run2(editFor(c.leaf, s.value, this.lits)), now2 = p?.find(out.key);
        s = h.next(now2 ? read4(now2.value) : NaN);
      }
      if (s.done && s.value !== null) {
        const r = yield* attemptOne(editFor(c.leaf, s.value, this.lits));
        if (r) return r;
      }
    }
    if (Number.isFinite(want) && Number.isFinite(read4(old))) for (const lit of numerals(this.lits).filter((l) => !locked(l) && !inPlace.has(l.id)).slice(0, 3)) {
      const h = numeral(lit.value, read4(old), want);
      let s = h.next();
      while (!s.done && Date.now() < until2) {
        const now2 = (yield* run2(change2(lit, s.value)))?.find(out.key);
        s = h.next(now2 ? read4(now2.value) : NaN);
      }
      if (s.done && s.value !== null) {
        const r = yield* attemptOne(change2(lit, s.value));
        if (r) return r;
      }
    }
    if (typeof out.value === "string") for (const { lit, probe: probe2, solve } of letters2(this.lits, old, text)) {
      if (locked(lit)) continue;
      const p = yield* run2(change2(lit, probe2)), to = solve(p?.find(out.key)?.value), r = to && (yield* attemptOne(change2(lit, to)));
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
  #no({ unsure, reads: reads2, ...because2 }) {
    return { ok: false, ...because2, source: this.source, program: this };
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
  let at3 = null;
  (function walk3(n) {
    if (n.type === "Identifier" && n.name === name && (!at3 || n.start < at3.start)) at3 = { start: n.start, end: n.end };
    for (const k in n) {
      if (k === "property" && !n.computed || k === "key" && !n.computed && !n.shorthand) continue;
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(ast);
  return at3;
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
  const wide2 = ({ start: start2, end }) => {
    for (; ; ) {
      let a = start2 - 1, b = end;
      while (/\s/.test(src[a])) a--;
      while (/\s/.test(src[b])) b++;
      if (src[a] !== "(" || src[b] !== ")") return { start: start2, end };
      start2 = a;
      end = b + 1;
    }
  };
  const visit = (n, name, parent) => {
    if (n.type === "VariableDeclarator") name = n.id.name || "";
    if (n.type === "Property") name = n.key.name ?? String(n.key.value ?? "");
    if (n.type === "ArrayExpression" && n.elements.length && n.elements.every(Boolean)) {
      const same3 = parent?.type === "ArrayExpression" && parent.elements.length > 1 && n.elements.length > 1 && parent.elements.every((e) => e?.type === "ArrayExpression" && e.elements.length === n.elements.length);
      out.push({ kind: "array", start: n.start, end: n.end, name, record: same3, els: n.elements.map(wide2) });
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
    if (l.kind === "num" || l.kind === "key" || l.html || !l.value?.includes("\n") || l.value.includes("<") || l.raw.includes("\\\\")) continue;
    if (l.kind === "tpl" && (src[l.start - 1] !== "`" || src[l.end] !== "`")) continue;
    const a = l.kind === "tpl" ? l.start : l.start + 1, b = l.kind === "tpl" ? l.end : l.end - 1;
    const els = [], re = /\\n|\r?\n/g, raw = src.slice(a, b);
    let at3 = 0, v = 0, m;
    const values = l.value.split("\n"), add2 = (e) => {
      const t = values[els.length] ?? "";
      els.push({ start: a + at3, end: a + e, vs: v, ve: v + t.length });
      v += t.length + 1;
    };
    while (m = re.exec(raw)) {
      add2(m.index);
      at3 = re.lastIndex;
    }
    add2(raw.length);
    if (els.length === values.length) out.push({ kind: "lines", start: l.start, end: l.end, name: l.label || src.slice(0, a).match(/([\w$]+)\s*=\s*[`'"]$/)?.[1] || "", lit: l.id, els });
  }
  return out.sort((x, y) => x.end - x.start - (y.end - y.start));
});
var homes3 = memo((p) => {
  const lists = listsOf(p), seen2 = /* @__PURE__ */ new Map();
  return (pos) => {
    if (!seen2.has(pos)) seen2.set(pos, lists.flatMap((l) => {
      if (pos < l.start || pos >= l.end) return [];
      const k = l.els.findIndex((e) => pos >= e.start && (pos < e.end || pos === e.start));
      return k < 0 ? [] : [[l, k]];
    }));
    return seen2.get(pos);
  };
});
function trail2(p, root3) {
  const order2 = [], seen2 = /* @__PURE__ */ new Set(), stack = [[root3, 0]], count2 = /* @__PURE__ */ new Map([[root3, 1]]), out = /* @__PURE__ */ new Map();
  if (!(root3 instanceof N)) return out;
  const lines2 = new Map(listsOf(p).filter((l) => l.kind === "lines").map((l) => [l.lit, l]));
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i2] = top;
    if (!i2 && seen2.has(n)) {
      stack.pop();
      continue;
    }
    seen2.add(n);
    const ks = kids4(n);
    if (i2 < ks.length) {
      top[1]++;
      if (!seen2.has(ks[i2])) stack.push([ks[i2], 0]);
    } else {
      order2.push(n);
      stack.pop();
    }
  }
  const add2 = (pos, c) => out.set(pos, Math.min((out.get(pos) || 0) + c, 1e9));
  for (const n of order2.reverse()) {
    let from2 = n.t === "sub" ? n.src : null;
    while (from2?.t === "cat" && from2.parts.length === 1) from2 = from2.parts[0];
    const c = count2.get(n), table2 = from2?.t === "lit" && lines2.get(from2.id);
    if (!c) continue;
    if (table2) {
      for (const e of table2.els) if (e.vs < n.e && e.ve > n.s) add2(e.start, c);
      continue;
    }
    if (n.t === "lit") {
      const l = lines2.get(n.id);
      if (l) l.els.forEach((e) => add2(e.start, c));
      else add2(p.lits[n.id].start, c);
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
function look3(p, where) {
  const items = [];
  const item = (tag, more3) => {
    const x = { tag, uses: /* @__PURE__ */ new Map(), text: /* @__PURE__ */ new Set(), free: "", ...more3 };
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
    const box2 = follow2(where.path, rootOf(p));
    if (!box2) return null;
    const byEl = /* @__PURE__ */ new Map(), latest = /* @__PURE__ */ new Map();
    for (const el of box2.children) if (!RULE.test(el.localName)) byEl.set(el, item(el.localName, { el }));
    for (const o of p.outputs.values()) {
      if (!o.el || o.node && !rooted(o.node)) continue;
      let e = o.el;
      while (e && e.parentNode !== box2) e = e.parentNode;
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
  const own8 = (l) => {
    if (owners.has(l)) return owners.get(l);
    const peers = /* @__PURE__ */ new Map();
    for (const x of items) if (x.by.has(l)) {
      if (!peers.has(x.tag)) peers.set(x.tag, []);
      peers.get(x.tag).push(x);
    }
    const users = /* @__PURE__ */ new Map(), least = /* @__PURE__ */ new Map();
    for (const [tag, list3] of peers) {
      const n = /* @__PURE__ */ new Map();
      for (const x of list3) for (const [pos] of x.by.get(l)) n.set(pos, (n.get(pos) || 0) + 1);
      users.set(tag, n);
      least.set(tag, (x, pos) => {
        let m = Infinity;
        for (const y of list3) if (y !== x) m = Math.min(m, y.uses.get(pos) || 0);
        return m;
      });
    }
    const r = items.map((x) => {
      const use = x.by.get(l);
      if (!use) return -1;
      const one2 = (list3) => {
        const s = new Set(list3.map((e) => e[1]));
        return s.size === 1 ? [...s][0] : null;
      };
      if (one2(use) !== null) return one2(use);
      const top = Math.max(...use.map((e) => e[2])), alone = peers.get(x.tag).length > 1;
      return (alone ? one2(use.filter(([pos]) => users.get(x.tag).get(pos) === 1)) : null) ?? one2(use.filter((e) => e[2] === top)) ?? (alone ? one2(use.filter(([pos, , c]) => c > least.get(x.tag)(x, pos))) : null) ?? -2;
    });
    owners.set(l, r);
    return r;
  };
  return { items, lists, own: own8, deco };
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
    const v = look3(p, where), i2 = v ? v.items.findIndex(is) : -1;
    if (i2 < 0) continue;
    for (const list3 of v.lists) {
      const own8 = v.own(list3), k = own8[i2];
      if (k === -2 && !out.length) why2 = `This depends on several rows${list3.name ? " of " + list3.name : ""}, so it is not clear which one you mean.`;
      if (k < 0 || list3.record || v.deco(list3)) continue;
      const apart4 = (l) => !within4(l, list3) && !within4(list3, l) && !v.deco(l);
      let group2 = v.items.map((_, j) => j).filter((j) => own8[j] === k);
      if (v.lists.some((l) => apart4(l) && new Set(group2.map((j) => v.own(l)[j]).filter((x) => x >= 0)).size > 1)) {
        if (!out.length) why2 = "This is made from two lists crossed with each other, so removing a row from either would change other items too.";
        continue;
      }
      out.push({ where, i: i2, list: list3, k, group: group2, with: [] });
      const pals = v.lists.filter((l) => l !== list3 && l.kind === list3.kind && l.els.length === list3.els.length && !within4(l, list3) && !within4(list3, l) && inStep(v, list3, l));
      for (const set2 of /* @__PURE__ */ new Set([pals.filter((l) => !v.deco(l)), pals])) if (set2.length) out.push({ where, i: i2, list: list3, k, with: set2, group: v.items.map((_, j) => j).filter((j) => [list3, ...set2].some((l) => v.own(l)[j] === k)) });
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
  const el = l.els[k], prev = l.els[k - 1], next3 = l.els[k + 1], close = l.end - 1;
  const own8 = comma(src, el.end, next3 ? next3.start : close), line2 = src.lastIndexOf("\n", el.start - 1) + 1;
  let nl = src.indexOf("\n", own8 < 0 ? el.end : own8 + 1);
  if (nl < 0) nl = src.length;
  const alone = line2 > l.start && !src.slice(line2, el.start).trim() && nl < close && /^\s*(\/\*((?!\*\/).)*\*\/\s*)*(\/\/.*)?$/.test(src.slice(own8 < 0 ? el.end : own8 + 1, nl));
  return { el, prev, next: next3, own: own8, line: line2, nl, alone, close };
}
function cuts2(src, l, k) {
  if (l.kind === "lines") return k + 1 < l.els.length ? [[l.els[k].start, l.els[k + 1].start]] : [[l.els[k - 1].end, l.els[k].end]];
  const { el, prev, next: next3, own: own8, line: line2, nl, alone, close } = place2(src, l, k), stop = own8 < 0 ? el.end : own8 + 1;
  if (!prev && !next3 && !(src.slice(l.start + 1, el.start) + src.slice(alone ? nl : stop, close)).trim()) return [[l.start + 1, close]];
  if (alone) {
    const above = (at3) => {
      const s2 = src.lastIndexOf("\n", at3 - 2) + 1;
      return s2 > l.start && s2 < at3 && /^\s*(\/\/.*|\/\*((?!\*\/).)*\*\/\s*)$/.test(src.slice(s2, at3 - 1)) ? s2 : at3;
    };
    let s = line2;
    while (above(s) !== s) s = above(s);
    if (s !== line2 && next3) {
      const n = src.lastIndexOf("\n", next3.start - 1) + 1;
      if (n <= nl || above(n) === n) s = line2;
    }
    const c = !next3 && own8 < 0 && prev ? comma(src, prev.end, el.start) : -1;
    return [...c < 0 ? [] : [[c, c + 1]], [s, nl + 1]];
  }
  if (!next3 && prev) {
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
  const { own: own8, line: line2, nl, alone } = place2(src, l, k);
  if (alone) {
    const crlf = src[nl - 1] === "\r", lead = (crlf ? "\r\n" : "\n") + src.slice(line2, el.start), at3 = crlf ? nl - 1 : nl;
    return { put: own8 < 0 ? [[el.end, ","], [at3, lead + copy2]] : [[at3, lead + copy2 + ","]], skip: lead.length };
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
    const all4 = lists.flatMap((l) => {
      const { put: put4, skip } = inserts(src, l, c.k);
      return put4.map(([at3, text], i2) => ({ at: at3, text, skip: i2 === put4.length - 1 ? skip : -1 }));
    }).sort((a, b) => a.at - b.at);
    let add2 = 0;
    for (const { at: at3, text, skip } of all4) {
      spans2.push([at3 + add2, at3 + add2 + text.length]);
      if (skip >= 0) gone.add(at3 + add2 + skip);
      add2 += text.length;
    }
    for (const { at: at3, text } of [...all4].reverse()) out = out.slice(0, at3) + text + out.slice(at3);
  }
  return { source: out, gone, toLong: (pos) => {
    for (const [s, e] of spans2) if (pos >= s) pos += e - s;
    return pos;
  } };
}
var visible2 = (p) => rootOf(p) ? rootOf(p).innerHTML : p.logs.join("\n") + [...p.outputs.values()].filter((o) => o.kind === "return").map((o) => o.value).join("\n");
var broken = (p) => visible2(p).match(/\b(undefined|NaN)\b|Infinity/g) || [];
function compare2(long, i2, group2, gone, short4, toLong, rows, primary) {
  const ownersOf = (v, map) => v.items.map((_, j) => {
    const m = /* @__PURE__ */ new Map();
    for (const l of v.lists) if (!v.deco(l)) {
      const k = v.own(l)[j];
      if (k >= 0 && !gone.has(map(l.els[k].start))) m.set(map(l.start), map(l.els[k].start));
    }
    return m;
  });
  const id3 = (x) => x, A = ownersOf(long, id3), B = ownersOf(short4, toLong);
  const shape2 = (x, map) => [...x.shape].map(map).sort((a, b) => a - b).join();
  const sa = long.items.map((x) => shape2(x, id3)), sb = short4.items.map((x) => shape2(x, toLong));
  const same3 = (a, b) => {
    const x = long.items[a], y = short4.items[b];
    if (x.tag !== y.tag || x.free !== y.free) return false;
    if (!A[a].size) return sa[a] === sb[b];
    for (const [l, e] of A[a]) if (B[b].get(l) !== e) return false;
    return true;
  };
  const loose2 = (a) => group2.includes(a) || !A[a].size && !long.items[a].by.has(primary);
  let at3 = /* @__PURE__ */ new Set([0]);
  for (let a = 0; a < long.items.length; a++) {
    const to = /* @__PURE__ */ new Set();
    for (const b of at3) {
      if (a === i2 || loose2(a)) to.add(b);
      if (a !== i2 && b < short4.items.length && same3(a, b)) to.add(b + 1);
    }
    at3 = to;
  }
  const count2 = (v, f) => {
    const m = /* @__PURE__ */ new Map();
    v.items.forEach((x, j) => f(j) && m.set(x.tag, (m.get(x.tag) || 0) + 1));
    return m;
  };
  const all4 = count2(long, () => true), left2 = count2(short4, () => true), mine = count2(long, (j) => group2.includes(j)), idle = count2(long, (j) => !group2.includes(j) && loose2(j));
  const extra2 = rows === 1 && [...at3].some((b) => B.slice(b).every((m, j) => !m.size && !(short4.items[b + j].tag === long.items[i2].tag && sb[b + j] === sa[i2])));
  if (!at3.has(short4.items.length) && !extra2) return false;
  for (const [tag, n] of all4) if (n - (left2.get(tag) || 0) > (mine.get(tag) || 0) + Math.ceil((idle.get(tag) || 0) / rows)) return false;
  return true;
}
function offstage(p, source2) {
  const o = p.opts, quiet = { ...o, console: void 0 };
  if (!o.root || !o.plainGlobals) return run(source2, quiet);
  const { __html, __root, ...globals } = o.plainGlobals(void 0, source2), body = globals.document.body;
  return run(source2, { ...quiet, globals: { ...o.globals, ...globals }, aside: true, reset: void 0, ran: void 0, page: void 0, html: void 0, root: o.root === o.root.ownerDocument.body ? body : body.firstElementChild });
}
var verb = { remove: "Removing", duplicate: "Duplicating" };
var snap2 = (p, c) => ({ view: look3(p, c.where), bad: broken(p) });
function judge(was, q, c, act, w) {
  if (q.error) return `${verb[act]} this row stops the program with an error: ${q.error.message}`;
  const bad = broken(q), had = was.bad;
  if (bad.length > had.length) return `${verb[act]} this row makes the output show "${bad.find((x) => !had.includes(x)) || bad[0]}".`;
  const before2 = was.view, after = look3(q, c.where);
  if (!after) return `${verb[act]} this row changes the layout of the page around it, so the result cannot be checked.`;
  const rows = c.list.els.length;
  if (act === "remove") {
    if (compare2(before2, c.i, c.group, w.gone, after, w.toLong, rows, c.list)) return null;
    const like3 = (v, map) => v.items.filter((x) => x.tag === before2.items[c.i].tag && [...x.shape].map(map).sort().join() === [...before2.items[c.i].shape].sort().join()).length;
    return like3(after, w.toLong) >= like3(before2, (x) => x) ? "Without that row this would still be there: something else takes its place." : "Removing that row would change other items too, not just this one." + (before2.lists.length > 1 ? " They are made from more than one list." : "");
  }
  const twin = (l) => l.els.findIndex((e) => w.gone.has(e.start)), lists = after.lists.filter((l) => twin(l) >= 0);
  const group2 = after.items.map((_, j) => j).filter((j) => lists.some((l) => after.own(l)[j] === twin(l)));
  const chosen2 = before2.items[c.i], shape2 = [...chosen2.shape].map(w.toLong).sort().join();
  const from2 = c.list.els[c.k].start, main = lists.find((l) => l.start === w.toLong(c.list.start));
  const rel = (x, l, s) => (x.by.get(l) || []).map(([pos]) => pos - s).sort().join();
  const i2 = main ? group2.find((j) => {
    const x = after.items[j];
    return x.tag === chosen2.tag && [...x.shape].sort().join() === shape2 && rel({ by: /* @__PURE__ */ new Map([[main, (x.by.get(main) || []).filter((e) => e[1] === twin(main))]]) }, main, main.els[twin(main)].start) === rel({ by: /* @__PURE__ */ new Map([[c.list, chosen2.by.get(c.list).filter((e) => e[1] === c.k)]]) }, c.list, from2);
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
  const row = c.list.els[c.k], here = look3(p, c.where), own8 = here.own(c.list), uses2 = (x) => [...x.keys()].some((pos) => pos >= row.start && pos < row.end);
  const spots2 = new Set(outside(p, c.where).filter((o) => uses2(trail2(p, o.node))).map((o) => o.el || o.key));
  const totals = here.items.filter((x, j) => !c.group.includes(j) && own8[j] === -2 && uses2(x.uses));
  return spots2.size + totals.length;
}
function outside(p, where) {
  const box2 = where.kind === "page" && follow2(where.path, rootOf(p));
  return [...p.outputs.values()].filter((o) => o.node && (o.el ? o.el.isConnected && !(box2 && box2 !== o.el && box2.contains(o.el)) : where.kind !== o.kind));
}
function shown2(p, where, start2, gone, map = (x) => x) {
  return outside(p, where).filter((o) => o.kind === "text" || o.kind === "log").map((o) => {
    const s = new Set([...trail2(p, o.node).keys()].flatMap((pos) => homes3(p)(pos).filter(([l]) => map(l.start) === start2).map(([l, k]) => map(l.els[k].start))));
    return s.size === 1 ? [...s][0] : null;
  }).filter((x) => x !== null && !gone.has(x)).sort((a, b) => a - b).join();
}
var tell2 = (p, c) => {
  const e = c.list.els[c.k], text = p.source.slice(e.start, e.end);
  return { label: c.list.kind === "lines" ? "line " + (c.k + 1) + (c.list.name ? " of " + c.list.name : "") : `${c.list.name || "list"}[${c.k}]`, start: e.start, end: e.end, text, line: p.source.slice(0, e.start).split("\n").length };
};
var refuse = (p, reason, program = p) => ({ ok: false, reason, source: p.source, program });
Program.prototype.item = function(target, act) {
  const { out, why: why2 } = candidates(this, target);
  let reason = null;
  for (const a of act ? [act] : ["remove", "duplicate"]) for (const c of out.slice(0, 12)) {
    const r = attempt7(this, c, a);
    if (r.w) return { ok: true, program: this, target, row: c, ...tell2(this, c), els: c.group.map((j) => look3(this, c.where).items[j].el).filter(Boolean) };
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
  const { w } = r, info = [c.list, ...c.with].map((list3) => tell2(p, { ...c, list: list3 }));
  const was = snap2(p, c), long = act === "remove" ? (x) => x : w.toLong, start2 = long(c.list.start), also = around4(p, c), had = shown2(p, c.where, start2, w.gone, long);
  const q = p.rerun(w.source), bad = judge(was, q, c, act, w) || ((m) => m && `Refused: tracing this program changes how it behaves (${m}).`)(q.mismatch());
  if (bad) {
    q.dispose();
    return refuse(p, bad, p.rerun(p.source));
  }
  const moved = had !== shown2(q, c.where, start2, w.gone, act === "remove" ? w.toLong : (x) => x);
  const note2 = [also && act === "remove" ? `It was also used in ${plural(also, "other place")}, which changed or went too.` : "", moved ? "Something else in the output now shows a different row." : ""].filter(Boolean).join(" ");
  const at3 = new Map(q.lits.map((l) => [act === "remove" ? w.toLong(l.start) : l.start, l.id])), ids2 = p.lits.map((l) => at3.get(act === "remove" ? l.start : w.toLong(l.start)) ?? -1);
  const rows = act === "remove" ? info : listsOf(q).flatMap((l) => l.els.flatMap((e, k) => w.gone.has(e.start) ? [tell2(q, { list: l, k })] : []));
  return { ok: true, source: q.source, program: q, structure: { act, rows, note: note2, ids: ids2 }, also, at: act === "duplicate" && c.made?.el ? pathOf(c.made.el, rootOf(q)) : void 0 };
}
Program.prototype.remove = function(target) {
  return change(this, target, "remove");
};
Program.prototype.duplicate = function(target) {
  return change(this, target, "duplicate");
};

// src/select.js
function selection({ win, doc, root: root3, opts, finish: finish2, typing, busy = () => false, program }) {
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
      const all4 = { left: Math.min(...rects.map((r) => r.left)), top: Math.min(...rects.map((r) => r.top)), right: Math.max(...rects.map((r) => r.right)), bottom: Math.max(...rects.map((r) => r.bottom)) };
      const near2 = [...now2.els[0].parentNode.children].filter((e) => !now2.els.includes(e) && now2.els.some((m) => m.localName === e.localName));
      if (!near2.some((e) => {
        const [x, y] = middle(e.getBoundingClientRect());
        return x > all4.left && x < all4.right && y > all4.top && y < all4.bottom;
      })) rects = [all4];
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
  function tell3() {
    const i2 = now2?.item;
    opts.onSelect?.(now2 && { ok: !!i2, typing: !!now2.quiet, label: i2?.label, line: i2?.line, start: i2?.start, end: i2?.end, text: i2?.text, reason: now2.reason });
  }
  function set2(next4) {
    if (!next4 && !now2) return;
    now2 = next4;
    draw();
    tell3();
  }
  const clear2 = () => set2(null);
  function select(el, quiet) {
    if (!el || !root3.contains(el) || el === root3) {
      clear2();
      return null;
    }
    const p = program(), item = p.item(el);
    if (item.ok) set2({ el, path: path(el), els: item.els, item, quiet });
    else if (!quiet && [...p.outputs.values()].some((o) => o.el === el && o.kind !== "text")) set2({ el, path: path(el), els: [el], item: null, reason: item.reason });
    else clear2();
    return now2 && now2.item;
  }
  function refresh() {
    if (!now2 || now2.el.isConnected) return;
    const el = follow3(now2.path), q = now2.quiet;
    now2 = null;
    if (el) select(el, q);
    if (!now2) {
      draw();
      tell3();
    }
  }
  function act(kind) {
    if (!now2 || busy()) return null;
    const from2 = program().source, r = now2.item ? program()[kind](now2.item) : { ok: false, reason: now2.reason };
    if (r.ok) set2(null);
    finish2(r, { from: from2, structure: r.structure, also: r.also || 0, changes: [] });
    if (r.ok && kind === "duplicate" && r.at) select(follow3(r.at));
    return r;
  }
  function next3(step2 = 1) {
    refresh();
    const all4 = [...root3.querySelectorAll("*")], mine = now2 ? now2.els : [];
    const inMine = (e) => mine.some((m) => m === e || m.contains(e) || e.contains(m));
    let i2 = now2 ? step2 > 0 ? Math.max(...mine.map((m) => all4.indexOf(m))) : Math.min(...mine.map((m) => all4.indexOf(m))) : step2 > 0 ? -1 : all4.length;
    for (let n = 0; n < 400; n++) {
      i2 += step2;
      if (i2 < 0 || i2 >= all4.length) break;
      if (inMine(all4[i2])) continue;
      const item = program().item(all4[i2]);
      if (item.ok && !item.els.some((e) => mine.includes(e))) {
        set2({ el: all4[i2], path: path(all4[i2]), els: item.els, item });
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
    clear2();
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
        if (e.key === "Enter") clear2();
        if (e.key === "Escape") set2({ ...now2, quiet: false });
      }
      return;
    }
    if (!now2 || now2.quiet || field(e.target)) return;
    const mod = e.ctrlKey || e.metaKey, plain2 = !mod && !e.altKey;
    const go = plain2 && e.key === "Escape" ? clear2 : plain2 && (e.key === "Delete" || e.key === "Backspace") ? () => act("remove") : mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "d" ? () => act("duplicate") : plain2 && /^Arrow(Right|Down)$/.test(e.key) ? () => next3(1) : plain2 && /^Arrow(Left|Up)$/.test(e.key) ? () => next3(-1) : null;
    if (!go) return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.repeat || /^Arrow/.test(e.key)) go();
  }
  const on = [[doc, "pointerdown", down], [doc, "pointerup", up], [doc, "pointercancel", up], [doc, "keydown", key], [doc, "scroll", draw], [win, "resize", draw]];
  for (const [t, k, f] of on) t.addEventListener(k, f, true);
  return { select, next: next3, clear: clear2, refresh, remove: () => act("remove"), duplicate: () => act("duplicate"), destroy() {
    clear2();
    for (const [t, k, f] of on) t.removeEventListener(k, f, true);
  } };
}

// src/saved.js
var NAMES3 = ["localStorage", "sessionStorage"];
function storage(entries = []) {
  const m = new Map(entries), text = (x) => String(u(x));
  const api = { getItem: (k) => m.get(text(k)) ?? null, setItem: (k, v) => {
    m.set(text(k), text(v));
  }, removeItem: (k) => {
    m.delete(text(k));
  }, clear: () => m.clear(), key: (i2) => [...m.keys()][u(i2)] ?? null };
  const own8 = (k) => typeof k === "string" && !(k in api) && k !== "length";
  return new Proxy(Object.create({}, Object.fromEntries(Object.entries(api).map(([k, value]) => [k, { value, writable: true, configurable: true }]))), {
    get: (t, k) => k === "length" ? m.size : own8(k) && m.has(k) ? m.get(k) : Reflect.get(t, k),
    set: (t, k, v) => own8(k) ? (m.set(k, text(v)), true) : Reflect.set(t, k, v),
    has: (t, k) => own8(k) && m.has(k) || k === "length" || Reflect.has(t, k),
    deleteProperty: (t, k) => own8(k) ? (m.delete(k), true) : Reflect.deleteProperty(t, k),
    ownKeys: () => [...m.keys()],
    getOwnPropertyDescriptor: (t, k) => own8(k) && m.has(k) ? { value: m.get(k), writable: true, enumerable: true, configurable: true } : void 0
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
  const all4 = NAMES3.map((name) => {
    try {
      const s = win[name];
      return s && typeof s.key === "function" ? { name, s, before: /* @__PURE__ */ new Map(), after: null } : null;
    } catch {
      return null;
    }
  }).filter(Boolean);
  let on = false;
  const each = (f) => {
    for (const x of all4) try {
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
      return all4.some((x) => x.before.size > 0);
    },
    /** Stand-ins holding what was saved before the last run, or nothing. */
    copies: (empty3) => Object.fromEntries(all4.map((x) => [x.name, storage(empty3 ? [] : x.before)]))
  };
}

// src/html.js
var WHOLE = /^(script|style|xmp|iframe|noembed|noframes)$/;
var WORDS = /^(title|textarea)$/;
var SPACE2 = /[ \t\n\f\r]/;
function tokens(h, from2 = 0, to = h.length) {
  const out = [], foreign = [];
  let i2 = from2, at3 = from2;
  const text = (s, e, kind = "data") => {
    if (e > s) out.push({ text: kind, s, e });
  };
  const skip = (mark2, k) => {
    const p = h.indexOf(mark2, k);
    return p < 0 || p >= to ? to : p + mark2.length;
  };
  const inside5 = () => foreign[foreign.length - 1];
  while (i2 < to) {
    const lt = h.indexOf("<", i2);
    if (lt < 0 || lt >= to) break;
    const c = h[lt + 1] ?? "", end = c === "/", first = end ? h[lt + 2] ?? "" : c;
    if (c === "!" || c === "?" || end && !/[a-z]/i.test(first)) {
      if (end && !first) break;
      text(at3, lt);
      if (h.startsWith("<!--", lt)) {
        const m = /^<!--(?:-?>|[^]*?(?:--!?>))/.exec(h.slice(lt, to));
        i2 = m ? lt + m[0].length : to;
      } else if (/svg|math/.test(inside5()) && h.startsWith("<![CDATA[", lt)) {
        i2 = skip("]]>", lt);
        text(lt + 9, Math.max(lt + 9, i2 - 3), "whole");
      } else i2 = skip(">", lt);
      at3 = i2;
      continue;
    }
    if (!/[a-z]/i.test(first)) {
      i2 = lt + 1;
      continue;
    }
    let k = lt + (end ? 2 : 1);
    while (k < to && !/[ \t\n\f\r/>]/.test(h[k])) k++;
    const name = h.slice(lt + (end ? 2 : 1), k).toLowerCase(), named2 = k, attrs = [];
    let closed = false;
    for (; ; ) {
      while (k < to && (SPACE2.test(h[k]) || h[k] === "/")) k++;
      if (k >= to) break;
      if (h[k] === ">") {
        closed = true;
        break;
      }
      const a = k++;
      while (k < to && !/[ \t\n\f\r/>=]/.test(h[k])) k++;
      const key = h.slice(a, k).toLowerCase();
      let j = k;
      while (j < to && SPACE2.test(h[j])) j++;
      if (h[j] !== "=" || j >= to) continue;
      j++;
      while (j < to && SPACE2.test(h[j])) j++;
      const q = h[j];
      let s, e;
      if (q === '"' || q === "'") {
        s = j + 1;
        e = h.indexOf(q, s);
        if (e < 0 || e >= to) {
          k = to;
          break;
        }
        k = e + 1;
      } else if (q === ">") {
        k = j;
        continue;
      } else {
        s = e = j;
        while (e < to && !/[ \t\n\f\r>]/.test(h[e])) e++;
        k = e;
      }
      if (!attrs.some((x) => x.name === key)) attrs.push({ name: key, s, e, q: q === '"' || q === "'" ? q : "" });
    }
    text(at3, lt);
    if (!closed) {
      at3 = i2 = to;
      break;
    }
    const self = h[k - 1] === "/";
    i2 = at3 = k + 1;
    if (end) {
      out.push({ close: name, s: lt, e: i2 });
      const n = foreign.lastIndexOf(name);
      if (n >= 0) foreign.length = n;
      continue;
    }
    out.push({ tag: name, s: lt, e: i2, name: named2, attrs });
    if (/^(svg|math)$/.test(name) || /^(svg|math)$/.test(inside5()) && /^(foreignobject|desc|title)$/.test(name)) {
      if (!self) foreign.push(name);
    }
    if (/^(svg|math)$/.test(inside5()) || !WHOLE.test(name) && !WORDS.test(name) && name !== "plaintext" || inside5() === name) continue;
    const stop = name === "plaintext" ? to : closing(h, name, i2, to);
    text(i2, stop, WORDS.test(name) ? "words" : "whole");
    i2 = at3 = stop;
  }
  text(at3, to);
  return out;
}
function closing(h, name, from2, to) {
  const re = name === "script" ? /<!--|-->|<(\/?)script(?=[ \t\n\f\r/>])/gi : new RegExp(`<(/)${name}(?=[ \\t\\n\\f\\r/>])`, "gi");
  let m, hidden3 = false, twice = false;
  re.lastIndex = from2;
  while ((m = re.exec(h)) && m.index < to) {
    if (m[0] === "<!--") hidden3 = true;
    else if (m[0] === "-->") hidden3 = twice = false;
    else if (!m[1]) {
      if (hidden3) twice = true;
    } else if (twice) twice = false;
    else return m.index;
  }
  return to;
}
var isPage = (text) => /^\ufeff?\s*(?:<!--[^]*?-->\s*)*<(?:!doctype\b|[a-z][\w-]*[\s/>])/i.test(text);

// src/page.js
var CODE = /&(?:#(?:x[\da-f]+|\d+);?|[a-z][a-z\d]*;?)|\r\n?/gi;
function decoder(doc) {
  const known4 = /* @__PURE__ */ new Map(), area = doc.createElement("textarea"), box2 = doc.createElement("div");
  return (code2, next3, attr) => {
    if (code2[0] === "\r") return "\n";
    const k = attr && !code2.endsWith(";") && /[=a-z\d]/i.test(next3) ? next3 : "", key = code2 + k + (attr ? '"' : "");
    let r = known4.get(key);
    if (r === void 0) {
      if (attr) {
        box2.innerHTML = `<i title="x${code2}${k}"></i>`;
        r = box2.firstChild.getAttribute("title").slice(1);
        if (k) r = r.slice(0, -1);
      } else {
        area.innerHTML = "x" + code2;
        r = area.value.slice(1);
      }
      known4.set(key, r);
    }
    return r;
  };
}
function read3(raw, decode, attr) {
  if (!/[&\r]/.test(raw)) return { value: raw, at: null };
  let value = "", from2 = 0;
  const at3 = [], plain2 = (s, e) => {
    for (let i2 = s; i2 < e; i2++) at3.push(i2);
    value += raw.slice(s, e);
  };
  for (const m of raw.matchAll(CODE)) {
    const v = decode(m[0], raw[m.index + m[0].length] ?? "", attr);
    if (v === m[0]) continue;
    plain2(from2, m.index);
    from2 = m.index + m[0].length;
    for (let i2 = 0; i2 < v.length; i2++) at3.push(i2 ? -1 : m.index);
    value += v;
  }
  plain2(from2, raw.length);
  at3.push(raw.length);
  return { value, at: at3 };
}
var MARKS = { "&": "&amp;", "<": "&lt;", "\xA0": "&nbsp;", "\r": "&#13;", '"': "&quot;", "'": "&#39;" };
function writer2(raw, how, decode) {
  const attr = how.q !== void 0, marks = attr ? how.q ? new RegExp(`[&\xA0\\r${how.q}]`, "g") : /[&\u00a0\r"]/g : /[&<\u00a0\r]/g;
  const spell2 = (t) => t.replace(marks, (c) => MARKS[c]);
  return (text) => {
    if (how.whole) return text.replace(new RegExp(`</(?=${how.whole})`, "gi"), "<\\/");
    const { value, at: at3 } = read3(raw, decode, attr), put4 = (i2) => at3 ? at3[i2] : i2;
    let s = 0, e = 0;
    while (s < value.length && s < text.length && value[s] === text[s]) s++;
    while (e < value.length - s && e < text.length - s && value[value.length - 1 - e] === text[text.length - 1 - e]) e++;
    while (s && put4(s) < 0) s--;
    while (e && put4(value.length - e) < 0) e--;
    let out = raw.slice(0, put4(s)) + spell2(text.slice(s, text.length - e)) + raw.slice(put4(value.length - e));
    if (read3(out, decode, attr).value !== text) out = spell2(text);
    return attr && !how.q && (/[\s"'`=<>]/.test(out) || !out) ? `"${out.replace(/"/g, "&quot;")}"` : out;
  };
}
var inner = (n) => n.localName === "template" && n.content || n;
var nodes = (root3) => {
  const out = [], stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    out.push(n);
    const l = inner(n).childNodes;
    for (let i2 = l.length - 1; i2 >= 0; i2--) stack.push(l[i2]);
  }
  return out;
};
var FROM = 57344;
var STEP = 4096;
var sign = (k) => String.fromCharCode(FROM + Math.floor(k / STEP), FROM + k % STEP);
var BUILT = /^(id|class|type|name|for|on.*|href|src|srcset|rel|target|role|xmlns.*|charset|method|action|lang|dir|tabindex|content|http-equiv|media|sizes|integrity|crossorigin|loading|decoding|autocomplete|pattern|accept|fill|stroke|d|points|viewbox|xlink:.*)$/;
var SHOWN = /^(value|placeholder|alt|title|aria-label|label)$/;
var SHAPE = /^(style|width|height|[xy][12]?|c[xy]|r[xy]?|transform)$/;
var JS = /^(|module|(text|application)\/(x-)?(java|ecma)script)$/i;
function parsed(html, from2, to, win, files) {
  const make3 = new win.DOMParser(), text = html.slice(from2, to), doc = make3.parseFromString(text, "text/html"), decode = decoder(win.document.implementation.createHTMLDocument(""));
  const toks = tokens(html, from2, to), words4 = [], lits = [], spots2 = [], add2 = (s, e, value, label2, how) => {
    const raw = html.slice(s, e), l = { kind: "html", html: true, value, start: s, end: e, raw, label: label2, role: "named", write: writer2(raw, how, decode) };
    return lits.push(l) - 1;
  };
  const nonce = "bw" + Math.random().toString(36).slice(2, 8);
  let second = "", at3 = from2;
  for (const [i2, t] of toks.entries()) {
    if (t.tag) {
      second += html.slice(at3, t.name) + ` ${nonce}="${i2}"`;
      at3 = t.name;
    }
    if (t.text !== "data") continue;
    const r = t.read = read3(html.slice(t.s, t.e), decode, false);
    second += html.slice(at3, t.s) + r.value.replace(/[^ \t\n\f\r]+/g, (w, p) => {
      words4.push({ t, p, w });
      return sign(words4.length - 1);
    });
    at3 = t.e;
  }
  second += html.slice(at3, to);
  const twin = make3.parseFromString(second, "text/html"), A = nodes(doc), B = nodes(twin), used = /* @__PURE__ */ new Set(), scripts = [], missing = [], told2 = /* @__PURE__ */ new Set();
  const same3 = A.length === B.length && A.every((n, i2) => n.nodeType === B[i2].nodeType && n.nodeName === B[i2].nodeName);
  if (same3 && words4.length < STEP * 4096) for (const [i2, n] of A.entries()) {
    const m = B[i2], up = n.parentNode?.nodeType === 11 ? null : n.parentNode;
    if (n.nodeType === 3) {
      if (!n.data.trim() || up && /^(script|style|title|textarea)$/.test(up.localName) && up.namespaceURI.endsWith("xhtml")) continue;
      const parts2 = place3(n.data, m.data, up);
      if (parts2) spots2.push({ i: i2, kind: "text", parts: parts2 });
    } else if (n.nodeType === 1 && m.hasAttribute(nonce)) {
      const k = +m.getAttribute(nonce), t = toks[k], own8 = toks[k + 1], label2 = `<${n.localName}>`;
      if (t?.tag !== n.localName.toLowerCase()) continue;
      if (n.localName === "script" && !told2.has(k)) {
        told2.add(k);
        script(n, t, own8);
      }
      for (const a of t.attrs) {
        if (BUILT.test(a.name) && !(a.name === "onload" && n === doc.body)) continue;
        const was = n.getAttributeNames().find((x) => x.toLowerCase() === a.name), { value } = read3(html.slice(a.s, a.e), decode, true);
        if (was === void 0 || n.getAttribute(was) !== value) continue;
        if (a.name === "onload") {
          if (value === html.slice(a.s, a.e)) scripts.push({ s: a.s, e: a.e, pre: "window.onload=function(event){", post: "\n}" });
          continue;
        }
        const hidden3 = !SHOWN.test(a.name) && !SHAPE.test(a.name) || a.name === "value" && !(/^(input|button)$/.test(n.localName) && !/^(hidden|checkbox|radio|file|image)$/i.test(n.getAttribute("type"))) || a.name === "title" && n.localName === "link";
        spots2.push({ i: i2, kind: "attr", name: was, hidden: hidden3, parts: [add2(a.s, a.e, value, `<${n.localName} ${was}>`, { q: a.q })] });
      }
      if (/^(script|style|title|textarea)$/.test(n.localName) && n.namespaceURI.endsWith("xhtml") && own8?.text && n.childNodes.length === 1) {
        const rc = own8.text === "words";
        let s = own8.s;
        if (n.localName === "textarea" && /[\r\n]/.test(html[s])) s += html.startsWith("\r\n", s) ? 2 : 1;
        const r = read3(html.slice(s, own8.e), decode, false), value = rc ? r.value : html.slice(s, own8.e);
        if (value === n.firstChild.data && value.trim()) spots2.push({ i: i2 + 1, kind: "text", hidden: n.localName !== "textarea", parts: [add2(s, own8.e, value, label2, rc ? {} : { whole: n.localName })] });
      }
    }
  }
  function place3(data2, signs2, up) {
    const parts2 = [], label2 = up ? `<${up.localName}>` : "";
    let open2 = null, at4 = 0, k = 0;
    const close = () => {
      if (open2) {
        const r = open2.t.read, put4 = (x) => r.at ? r.at[x] : x, s = put4(open2.from), e = put4(open2.to);
        if (s < 0 || e < 0) return false;
        parts2.push(add2(open2.t.s + s, open2.t.s + e, r.value.slice(open2.from, open2.to), label2, {}));
      }
      open2 = null;
      return true;
    };
    while (k < signs2.length) {
      const c = signs2.charCodeAt(k);
      if (c < FROM || c >= FROM + STEP) {
        const from3 = k;
        while (k < signs2.length && SPACE2.test(signs2[k])) k++;
        if (k === from3) return null;
        const gap = signs2.slice(from3, k);
        if (data2.slice(at4, at4 + gap.length) !== gap) return null;
        at4 += gap.length;
        const next3 = signs2.length > k && words4[(signs2.charCodeAt(k) - FROM) * STEP + signs2.charCodeAt(k + 1) - FROM];
        if (open2 && open2.t.read.value.startsWith(gap, open2.to)) open2.to += gap.length;
        else if (next3 && next3.t.read.value.slice(Math.max(0, next3.p - gap.length), next3.p) === gap && next3.p >= gap.length) {
          if (!close()) return null;
          open2 = { t: next3.t, from: next3.p - gap.length, to: next3.p };
        } else {
          if (!close()) return null;
          parts2.push(gap);
        }
        continue;
      }
      const id3 = (c - FROM) * STEP + signs2.charCodeAt(k + 1) - FROM, w = words4[id3];
      k += 2;
      if (!w || used.has(id3) || data2.slice(at4, at4 + w.w.length) !== w.w) return null;
      used.add(id3);
      at4 += w.w.length;
      if (!open2 || open2.t !== w.t || open2.to !== w.p) {
        if (!close()) return null;
        open2 = { t: w.t, from: w.p, to: w.p };
      }
      open2.to = w.p + w.w.length;
    }
    return at4 === data2.length && close() ? parts2 : null;
  }
  function script(n, t, own8) {
    const src = n.getAttribute("src");
    if (!JS.test(n.getAttribute("type") ?? "") || n.namespaceURI.endsWith("svg")) return;
    if (src === null) {
      if (own8?.text) scripts.push({ s: own8.s, e: own8.e });
      return;
    }
    const f = files(src);
    if (f) scripts.push({ s: f.start, e: f.end });
    else missing.push(src);
  }
  scripts.sort((a, b) => !!a.pre - !!b.pre);
  return { doc, spots: spots2, lits, scripts, missing, html: text, at: new Map(A.map((n, i2) => [n, i2])) };
}
function copies2(doc, list3, sheet) {
  const holder = doc.createElement("div"), out = [...list3].map((n) => doc.importNode(n, true));
  const still2 = (s) => {
    holder.innerHTML = "<script><\/script>";
    const c = holder.firstChild;
    c.remove();
    for (const a of s.attributes) c.setAttribute(a.name, a.value);
    c.textContent = s.textContent;
    return c;
  };
  const fix = (n) => {
    if (n.nodeType !== 1 && n.nodeType !== 11) return n;
    if (n.localName === "script") return still2(n);
    const css = n.localName === "link" && /\bstylesheet\b/i.test(n.rel) && sheet(n.getAttribute("href"));
    if (typeof css === "string") {
      const s = doc.createElement("style");
      s.textContent = css;
      return s;
    }
    for (const c of [...inner(n).childNodes]) {
      const x = fix(c);
      if (x !== c) c.replaceWith(x);
    }
    return n;
  };
  return out.map(fix);
}
var placed = /* @__PURE__ */ new WeakMap();
var JOIN = "\n;\n";
function pageBuild(win, { file, inside: inside5, more: more3 } = {}) {
  const kept2 = /* @__PURE__ */ new Map(), near2 = (p, dir) => {
    p = p.replace(/[?#].*$/, "");
    const out = p.startsWith("/") ? [] : dir.split("/").slice(0, -1);
    for (const x of p.split("/")) if (x === "..") out.pop();
    else if (x && x !== ".") out.push(x);
    return out.join("/");
  };
  const find2 = (text) => {
    const all4 = file === void 0 ? [] : split2(text), own8 = all4.find((f) => f.name === file);
    return { own: own8 ?? { start: 0, end: text.length }, all: all4 };
  };
  function get(text) {
    let r = kept2.get(text);
    if (r) {
      kept2.delete(text);
      kept2.set(text, r);
      return r;
    }
    const { own: own8, all: all4 } = find2(text), dir = file?.includes("/") ? file.slice(0, file.lastIndexOf("/") + 1) : "", named2 = (p) => !p ? void 0 : /^(\w+:|\/\/)/.test(p) ? all4.find((f) => f.name === p) : all4.find((f) => f.name === near2(p, dir));
    r = parsed(text, own8.start, own8.end, win, named2);
    const plus = more3?.js && all4.find((f) => f.name === more3.js), look5 = more3?.css && all4.find((f) => f.name === more3.css);
    if (plus && !r.scripts.some((x) => x.s === plus.start)) r.scripts.splice(r.scripts.findLastIndex((x) => !x.pre) + 1, 0, { s: plus.start, e: plus.end });
    if (look5 && ![...r.doc.querySelectorAll("link")].some((l) => named2(l.getAttribute("href")) === look5)) {
      const s = r.doc.createElement("style");
      s.textContent = text.slice(look5.start, look5.end);
      r.doc.head.append(s);
    }
    if (more3?.styles) {
      const s = r.doc.createElement("style");
      s.setAttribute("data-backwrite", "");
      s.textContent = more3.styles(text).join("\n");
      r.doc.head.append(s);
    }
    r.sheet = (href) => {
      const f = named2(href);
      return f && text.slice(f.start, f.end);
    };
    kept2.set(text, r);
    if (kept2.size > 6) kept2.delete(kept2.keys().next().value);
    return r;
  }
  const script = (text) => get(text).scripts.map((r) => (r.pre ?? "") + text.slice(r.s, r.e) + (r.post ?? "")).join(JOIN);
  const note2 = (root3, p, pairs) => placed.set(root3, p.spots.filter((s) => pairs.has(s.i)).map((s) => ({ ...s, el: pairs.get(s.i) })));
  let head = null;
  const page = {
    html: (text) => get(text).html,
    missing: (text) => get(text).missing,
    /** Put the page into `root`: the whole of it when that is the body, or else what stands in its body. */
    put(text, root3) {
      const p = get(text), doc = root3.ownerDocument, whole2 = root3 === doc.body, { documentElement: H2, body, head: heads } = p.doc, at3 = p.at, pairs = /* @__PURE__ */ new Map();
      const pair = (from2, to) => {
        const a = [...from2].flatMap(nodes), b = to.flatMap(nodes);
        if (a.length === b.length) a.forEach((n, i2) => {
          if (n.nodeName === b[i2].nodeName) pairs.set(at3.get(n), b[i2]);
        });
      };
      if (whole2) {
        for (const a of H2.attributes) doc.documentElement.setAttribute(a.name, a.value);
        for (const a of body.attributes) if (a.name !== "onload") doc.body.setAttribute(a.name, a.value);
      }
      const inHead = heads.innerHTML, still2 = head && head.doc === doc && head.inHead === inHead && head.list.every((n, i2) => n.nodeType !== 1 || n.outerHTML === head.was[i2]);
      const list3 = still2 ? head.list : copies2(doc, heads.childNodes, p.sheet);
      if (!still2 && head?.doc === doc) for (const n of head.list) n.remove();
      if (!still2 || list3.some((n) => n.parentNode !== doc.head)) doc.head.append(...list3);
      if (doc === win.document) head = { doc, inHead, list: list3, was: list3.map((n) => n.outerHTML) };
      pair(heads.childNodes, list3);
      const own8 = copies2(doc, body.childNodes, p.sheet);
      root3.replaceChildren(...own8);
      pair(body.childNodes, own8);
      note2(root3, p, pairs);
    },
    /** Is this one of the parts that `put` keeps in the head? */
    keeps: (n) => !!head?.list.includes(n),
    clear() {
      for (const n of head?.list || []) n.remove();
      head = null;
    },
    spots: (root3) => placed.get(root3) || [],
    ...!inside5 && { script }
  };
  function join(c, text) {
    const first = c.lits.length;
    for (const l of get(text).lits) c.lits.push({ ...l, id: c.lits.length });
    if (file !== void 0 && !inside5) {
      for (const f of find2(text).all) for (const l of c.lits) if (l.start >= f.start && l.end <= f.end) l.file = f.name;
    }
    return { ...c, spots: { first } };
  }
  return {
    page,
    traced(text, explain) {
      if (inside5) return join(inside5.traced(text, explain), text);
      const { scripts, html } = get(text), body = [], regions = [];
      for (const [i2, r] of scripts.entries()) {
        const ast = new Parser({ ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, allowHashBang: false }, text.slice(0, r.e), r.s).parse();
        if (i2 || r.pre) for (const s of ast.body) delete s.directive;
        body.push(...ast.body);
        regions.push({ ...r, list: ast.body });
      }
      return join(compile(text, explain, explain ? null : html, { ast: { type: "Program", sourceType: "script", start: 0, end: text.length, body }, regions, join: JOIN }), text);
    },
    plain: (text) => inside5 ? inside5.plain(text) : script(text),
    env: () => inside5 ? inside5.env() : {}
  };
}

// src/live.js
var SVG = "http://www.w3.org/2000/svg";
var MEASURES = /getBoundingClientRect|getComputedStyle|(client|offset|scroll)(Width|Height|Left|Top)|innerWidth|innerHeight|getBBox|measureText/;
var GEOMETRY = /^([xy][12]?|c[xy]|r[xy]?|width|height|left|top|right|bottom|transform)$/;
var OUTSIDE = /indexedDB|\.cookie|\b(parent|top|frames)\s*(\?\.|\.|\[)\s*['"`]?document|\{[^{}]*\b(document|(local|session)Storage)\b[^{}]*\}\s*=(?!=)/;
function numberIn(n) {
  if (!(n instanceof N)) return null;
  if (typeof n.v === "number") return { num: n, unit: "" };
  const parts2 = flat(n), nums = parts2.filter((p) => p.t === "fmt");
  const rest2 = parts2.filter((p) => p.t !== "fmt").map((p) => p.v).join("").trim();
  if (nums.length === 1 && !/\d/.test(rest2)) return { num: nums[0].num, unit: rest2 };
  if (!nums.length && /^-?[\d.]+[a-z%]*$/i.test(n.v.trim())) return { num: parseNode(n, parseFloat), unit: n.v.trim().replace(/^[-\d.]+/, "") };
  return null;
}
function translateIn(n) {
  if (!(n instanceof N) || !/^\s*translate(3d)?\(/.test(n.v) || /\).*\(/.test(n.v)) return null;
  const nums = flat(n).filter((p) => p.t === "fmt").map((p) => p.num);
  return nums.length === 2 ? nums : null;
}
function live2(source2, opts = {}) {
  const win = opts.window || window, doc = win.document, root3 = opts.root || doc.body;
  if (source2 && typeof source2 === "object") return site2(source2, opts, win);
  const build = opts.build || (isPage(source2) ? pageBuild(win) : void 0), page = build?.page, code2 = page?.script ?? ((s) => s);
  const first = root3.innerHTML, headCount = doc.head.childNodes.length, attrsOf = (el) => [...el.attributes].map((a) => [a.name, a.value]), bodyAttrs = attrsOf(doc.body), htmlAttrs = attrsOf(doc.documentElement);
  const saved = savedData(win);
  let was = null;
  let lastHover = null, program = null, drag = null, offer = null, refused = null, box2, input = null, dead = false, busy = null;
  const runOpts = {
    window: win,
    root: root3,
    choose: opts.choose,
    locked: opts.locked,
    maxLoops: opts.maxLoops,
    console: opts.console,
    build,
    reset(source3) {
      saved.rewind(code2(source3));
      if (!page) root3.innerHTML = first;
      const extra2 = [...doc.head.childNodes].filter((n) => !page?.keeps(n));
      while (extra2.length > headCount) extra2.pop().remove();
      const back = (el, was2) => {
        for (const a of [...el.attributes]) if (!was2.some(([k]) => k === a.name)) el.removeAttribute(a.name);
        for (const [k, v] of was2) if (el.getAttribute(k) !== v) el.setAttribute(k, v);
      };
      back(doc.body, bodyAttrs);
      if (page && root3 === doc.body) back(doc.documentElement, htmlAttrs);
      page?.put(source3, root3);
    },
    page: () => first,
    ran: saved.note,
    held: () => saved.held,
    html: () => root3.innerHTML,
    skipCheck: (s) => MEASURES.test(code2(s)),
    noExplain: (s) => OUTSIDE.test(code2(s)),
    plainGlobals(empty3, source3) {
      const d = beside(win);
      let r = d.body;
      if (root3 !== doc.body) {
        r = d.createElement(root3.tagName);
        for (const a of root3.attributes) r.setAttribute(a.name, a.value);
        d.body.append(r);
      }
      if (page) page.put(source3, r);
      else r.innerHTML = first;
      writes(d, r);
      return { document: d, __root: r, ...saved.copies(empty3), __html: () => r.innerHTML };
    }
  };
  const giveUp = () => {
    if (busy) {
      busy.stopped = true;
      busy.now?.dispose();
      busy = null;
    }
  };
  const start2 = (src) => {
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
  const presses = (o, e) => !!o?.html && !e.altKey && !!e.target.closest?.("button,select,[onclick],[role=button]");
  const tip = (el, i2) => {
    const m = el.getScreenCTM?.(), x = el["x" + i2]?.baseVal.value, y = el["y" + i2]?.baseVal.value;
    return m && x !== void 0 ? { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f } : null;
  };
  const middle = (r) => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });
  function handles(el, x, y, from2 = outs()) {
    const mine = from2.filter((o) => o.el === el && (o.kind === "attr" || o.kind === "style"));
    if (!mine.length) return [];
    const list3 = [], svg = el.namespaceURI === SVG && el.localName !== "svg";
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
      const has2 = (n) => !!(get(n, "attr") || get(n, "style"));
      const add2 = (axis, build2, far, edge) => list3.push({ key, axis, build: build2, far, sign: 1, toLocal, tol: 0.5 / px, edge: edge || (axis === "x" ? "left" : "top") });
      const pair = (n, a, b) => {
        if (has2(a) || has2(b)) {
          const A = attr(a), B = attr(b);
          add2(n, (p) => {
            const x2 = A(p), y2 = B(p);
            return x2 === void 0 || y2 === void 0 ? void 0 : op("+", x2, y2);
          }, true, n === "x" ? "right" : "bottom");
        }
      };
      const tag = el.localName;
      if (tag === "circle" || tag === "ellipse") {
        if (has2("cx")) add2("x", attr("cx"));
        if (has2("cy")) add2("y", attr("cy"));
        list3.forEach((h) => {
          h.edge = h.axis === "x" ? "midX" : "midY";
        });
      } else if (tag === "line") {
        for (const i2 of [2, 1]) {
          const at3 = tip(el, i2), end = (axis) => {
            const h = list3[list3.length - 1];
            h.edge = null;
            h.end = i2;
            h.at = at3?.[axis];
          };
          if (has2("x" + i2)) {
            add2("x", attr("x" + i2));
            end("x");
          }
          if (has2("y" + i2)) {
            add2("y", attr("y" + i2));
            end("y");
          }
        }
      } else {
        if (has2("y")) add2("y", attr("y"));
        if (has2("x")) add2("x", attr("x"));
        if (tag !== "text") {
          pair("y", "y", "height");
          pair("x", "x", "width");
        }
        const b = el.getBoundingClientRect();
        list3.forEach((h) => {
          h.near = h.axis === "x" ? x - b.left < b.right - x ? "left" : "right" : y - b.top < b.bottom - y ? "top" : "bottom";
        });
      }
      const t2 = get("transform", "attr") || get("transform", "style");
      if (t2 && translateIn(t2.node)) {
        add2("x", (p) => translateIn(latest(p, t2.key))?.[0]);
        add2("y", (p) => translateIn(latest(p, t2.key))?.[1]);
      }
      return list3;
    }
    const local2 = (dx, dy) => ({ x: dx, y: dy });
    const still2 = () => {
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
    const r = still2(), found = [];
    for (const [name, axis, size2] of [["height", "y", true], ["width", "x", true], ["left", "x"], ["top", "y"], ["right", "x"], ["bottom", "y"]]) {
      const o = get(name, "style") || size2 && get(name, "attr");
      if (!o) continue;
      const n = numberIn(o.node);
      if (!n || typeof n.num.v !== "number") continue;
      const m = slopes(o, n), at3 = axis === "x" ? x : y, pair = axis === "x" ? ["left", "right"] : ["top", "bottom"];
      const top = Math.max(...pair.map((e) => Math.abs(m[e])));
      const edge = pair.sort((a, b) => Math.abs(at3 - r[a]) - Math.abs(at3 - r[b])).find((e) => Math.abs(m[e]) > top * 0.3);
      if (!edge || top < 1e-4) continue;
      found.push({ axis, size: size2, edge, near: pair[0], sign: 1 / m[edge], tol: 0.5 / Math.abs(m[edge]), key: o.key, build: (p) => numberIn(latest(p, o.key))?.num, toLocal: local2 });
    }
    const t = get("transform", "style");
    if (t && translateIn(t.node)) for (const [i2, axis] of ["x", "y"].entries()) found.push({ axis, edge: axis === "x" ? "left" : "top", sign: 1, tol: 0.5, key: t.key, build: (p) => translateIn(latest(p, t.key))?.[i2], toLocal: local2 });
    const near2 = (h) => Math.abs((h.axis === "x" ? x : y) - r[h.edge]) <= 7;
    const resize = found.filter((h) => h.size && near2(h) && found.some((o) => o.axis === h.axis && !o.size));
    if (resize.length) return resize;
    list3.push(...found.filter((h) => !h.size || !found.some((o) => o.axis === h.axis && !o.size)));
    return list3;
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
    const all4 = [...outs(), ...blind()];
    for (let e = el, i2 = 0; e && e.nodeType === 1 && e !== root3 && i2 < 6; e = e.parentNode, i2++) {
      const hs = all4.some((o) => o.el === e && o.kind !== "text") ? handles(e, x, y, all4) : [];
      if (hs.length) return hs;
    }
    return null;
  }
  function explain(because2) {
    if (because2) opts.onEdit?.({ ok: false, ...because2, source: program.source, changes: [], choices: [], also: 0, commit: true });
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
    if (box2) return box2;
    box2 = doc.createElement("div");
    box2.setAttribute("data-backwrite", "");
    box2.style.cssText = "position:fixed;pointer-events:none;z-index:2147483646;border:1.5px solid " + (opts.color || "#e8590c") + ";border-radius:4px;display:none;box-sizing:border-box";
    doc.documentElement.append(box2);
    return box2;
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
    if (box2) box2.style.display = "none";
  }
  const range = (lit) => ({ start: lit.start, end: lit.end, label: lit.label });
  const brief = (c, src = program.source) => ({ label: c.label, before: c.before, after: c.text ?? c.after, from: c.from, to: c.to, ...(({ line: line2, file }) => ({ line: line2, ...file !== void 0 && { file } }))(place(src, c)), ...c.reads !== void 0 && { reads: c.reads } });
  function finish2(r, info) {
    if (r.program) program = r.program;
    refused = !r.ok && !r.ask && r.choices?.length ? info : null;
    hide();
    lastHover = null;
    picker2?.refresh();
    opts.onEdit?.({ ok: r.ok, unchanged: !!r.unchanged, ask: !!r.ask, reason: r.reason, where: r.where, kind: r.kind, source: program.source, changes: r.change ? [r.change, ...r.change.more || []] : [], choices: (r.choices || []).map((c) => brief(c)), chosen: r.chosen, close: r.close, also: (r.also || []).length, gone: (r.also || []).filter?.((a) => a.from === void 0 || a.to === void 0).length || 0, note: r.note || "", moved: !!r.moved, settled: r.settled, commit: true, ...info });
    return r;
  }
  const here = (el, attr) => {
    const all4 = [...program.outputs.values(), ...program.blind.values()];
    return attr ? all4.find((o) => o.el === el && o.name === attr) : all4.find((o) => o.kind === "text" && o.el === el) || ((l) => l.length === 1 ? l[0] : null)(all4.filter((o) => o.kind === "text" && o.el?.parentNode === el && String(u(o.value)).trim()));
  };
  function edit(key, value, o) {
    if (busy) {
      const mine = busy;
      return mine.done.then(() => mine.stopped ? null : edit(key, value, o));
    }
    if (key?.nodeType) {
      const own8 = here(key, o?.attr);
      if (!own8) return finish2({ ok: false, kind: "unknown", reason: page ? "Backwrite could not find the exact place of this in the HTML or the code." : "This was not made by the code.", source: program.source, program }, { value, from: program.source });
      key = own8.key;
    }
    hide();
    offer = refused = null;
    const from2 = program.source;
    const at3 = program.find(key);
    if (at3?.node && at3.kind === "text" && at3.el && !(at3.el.nodeType === 1 ? at3.el : at3.el.parentNode)?.closest?.("pre,textarea") && [...allLits(at3.node)].every((i2) => program.lits[i2].html) && o?.was === void 0 && typeof value === "string") value = refit(String(u(at3.value) ?? ""), value);
    if (!program.find(key)) {
      const el = o?.el, now2 = el && outs().find((q) => q.el === el && q.kind === "text");
      if (!now2 && program.late) return later(key, value, o, from2);
      if (!now2) return finish2({ ok: false, kind: "moving", reason: "This keeps changing on its own, so there is no settled value to edit.", source: from2, program }, { key, value, from: from2 });
      key = now2.key;
    }
    if (program.late) return later(key, value, o, from2);
    return finish2(program.edit(key, value, o), { key, value, from: from2 });
  }
  function later(key, value, o, from2) {
    const mine = busy = { stopped: false };
    return mine.done = program.editLater(key, value, { pick: o?.pick, was: o?.was, out: o?.out, signal: mine }).catch((e) => {
      opts.onError?.(e);
      return { ok: false, kind: "unsafe", reason: "This edit could not be checked, so nothing was changed.", source: from2, program: mine.stopped ? program : program.rerun(from2) };
    }).then((r) => {
      if (mine.stopped) return null;
      busy = null;
      return finish2(r, { key: r.asked ?? key, value, from: from2 });
    });
  }
  function openText(o) {
    const r = rectOf(o), host = o.el.nodeType === 1 ? o.el : o.el.parentNode, cs = win.getComputedStyle(host), text = String(u(o.node));
    const folds = !/^(pre|break-spaces)/.test(cs.whiteSpace) && /\n/.test(text.trim());
    const lead = text.match(/^\s*/)[0], tail = text.trim() ? text.match(/\s*$/)[0] : "", shown3 = folds ? seen(text) : text.trim();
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
      if (save && v !== shown3) edit(o.key, folds ? refit(text, v) : lead + v + tail, { el: o.el, was: text, out: o });
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") close(true);
      if (e.key === "Escape") close(false);
    });
    input.addEventListener("blur", () => close(true));
    hide();
  }
  function given3(e) {
    if (e.target.closest?.("a,button,input,select,textarea,label,summary,option,[onclick],[role=button],[tabindex],[contenteditable]") || win.getComputedStyle(e.target).cursor === "pointer") return false;
    const t = [...e.target.childNodes].find((n) => n.nodeType === 3 && n.data.trim() && inside5(rectOf({ el: n }), e.clientX, e.clientY));
    if (!t) return false;
    if (page) return true;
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
    const over = textAt(e.target, e.clientX, e.clientY), text = presses(over, e) ? null : over, shape2 = shapeAt(e.target, e.clientX, e.clientY);
    if (!text && !shape2) {
      const flat2 = textAt(e.target, e.clientX, e.clientY, blind()), hs = stuckAt(e.target, e.clientX, e.clientY);
      if (flat2 || hs) drag = { x: e.clientX, y: e.clientY, flat: flat2, hs };
      else if (e.isTrusted !== false && given3(e)) drag = { x: e.clientX, y: e.clientY, html: true };
      return;
    }
    drag = { x: e.clientX, y: e.clientY, text, shape: shape2, base: program, on: null, from: program.source, id: e.pointerId };
    if (shape2) {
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
  const spot5 = (r, edge) => edge === "midX" ? (r.left + r.right) / 2 : edge === "midY" ? (r.top + r.bottom) / 2 : r[edge];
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
    return spot5(drag.shape.r, h.edge) + (h.axis === "x" ? dx : dy) - spot5(el.getBoundingClientRect(), h.edge);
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
      const went = spot5(el.getBoundingClientRect(), h.near) - spot5(drag.shape.r, h.near);
      if (Math.abs(went) > 2 && Math.abs(target - h.v0) > 1e-9) {
        h.edge = h.near;
        h.tol = 0.5 * Math.abs((target - h.v0) / went);
        h.sign = (target - h.v0) / h.toLocal(h.axis === "x" ? went : 0, h.axis === "y" ? went : 0)[h.axis];
        return pull(dx, dy);
      }
    }
    const off3 = on2.map((h) => h.size && goals.find((g) => g.h === h).target === 0 ? 0 : lag(h, dx, dy)), swing = on2.some((h) => swung(h, h.axis === "x" ? dx : dy)), far = swing || off3.some((d) => Math.abs(d) > 2);
    drag.off = far;
    const left2 = Math.max(...off3.map(Math.abs)), better = !tries || left2 < drag.left - 0.5;
    drag.left = left2;
    if (far && !swing && better && tries < 5) {
      on2.forEach((h, i2) => {
        const want = h.axis === "x" ? dx : dy, asked2 = want + h.more, went = want - off3[i2], gain = asked2 / went;
        h.more = Math.abs(went) > 1 && gain > 0.05 && gain < 50 ? want * gain - want : h.more + off3[i2];
      });
      return pull(dx, dy, tries + 1);
    }
    report2(false);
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
      const off3 = goals.find((g) => g.leaf.t === "lit" && missed(p, g));
      if (!off3) break;
      const n = off3.h.build(p), leaf = n instanceof N && leaves(n).find((l) => l.t === "lit" && l.id === off3.leaf.id);
      const x = leaf && solveLeaf(n, leaf, off3.target, (v) => Math.abs(v - off3.target) <= off3.h.tol);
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
  function report2(commit, extra2) {
    tell3(drag.on.map((h) => h.lit), { commit, from: drag.from, stuck: !!drag.stuck, ...extra2 });
  }
  function tell3(lits, info) {
    const changes2 = [...new Map(lits.map((l) => [l.id, l])).values()].map((l) => {
      const now2 = program.lits[l.id];
      return { id: l.id, label: l.label, start: now2.start, end: now2.end, before: l.raw, after: now2.raw };
    }).filter((c) => c.before !== c.after);
    opts.onEdit?.({ ok: true, source: program.source, changes: changes2, choices: [], also: 0, drag: true, ...info });
  }
  function rivals({ h, leaf, target }, { base, shape: shape2 }, max) {
    const all4 = base.solve([{ num: h.node, target, accept: (x) => Math.abs(x - target) <= h.tol }], h.node).list;
    const used = all4.find((c) => c.leaf === leaf || leaf.t === "lit" && c.leaf.t === "lit" && c.leaf.id === leaf.id);
    if (!used) return [];
    const parts2 = [...base.outputs.values()].filter((o) => o.el === shape2.el && o.node && GEOMETRY.test(o.name)).flatMap((o) => translateIn(o.node) || numberIn(o.node)?.num || []);
    const cost = (c) => c.score - spread(c), small = (c) => (!c.label || c.label.endsWith("]")) && c.role !== "formula" && Number.isInteger(c.from) && Math.abs(c.from) < 10;
    const bare4 = (c) => c.role === "formula";
    const good = all4.filter((c) => c !== used && cost(c) < (bare4(c) ? 6 : 5) && !(small(c) && !Number.isInteger(c.to)) && parts2.every((n) => Math.abs(replay(n, c.leaf, c.to) - replay(n, used.leaf, used.to)) <= h.tol * 3));
    const best = [...good.filter((c) => !bare4(c)), ...good.filter((c) => bare4(c) && cost(c) < 5)];
    return [used, ...(best.length ? best : good).slice(0, max)];
  }
  function present(asking) {
    const two2 = offer.sides.filter((s) => s.c).length > 1, open2 = asking ? [offer.ask[0]] : offer.sides;
    offer.shown = open2.flatMap((side) => side.list.filter((c) => asking || c !== side.c).map((c) => ({ side, c })));
    const choices = offer.shown.map(({ side, c }) => ({ ...brief(c, offer.base.source), ...two2 && { axis: side.h.axis } }));
    if (asking) opts.onEdit?.({ ok: false, ask: true, reason: "More than one change would work. Pick one.", source: program.source, changes: [], choices, also: 0, commit: false, drag: true, from: offer.base.source });
    else tell3(offer.sides.map((s) => (s.c || s.h).lit), { commit: true, from: offer.base.source, choices, chosen: -1, stuck: offer.stuck, ...offer.stuck && offer.why });
  }
  function dropped(why2) {
    refused = null;
    const max = drag.goals.length > 1 ? 2 : 3;
    const sides = drag.goals.map((g) => {
      const list3 = rivals(g, drag, max);
      return { ...g, list: list3, c: list3[0] };
    });
    offer = { base: drag.base, sides, stuck: !!drag.stuck, why: why2, ask: opts.choose === "ask" ? sides.filter((s) => s.list.length > 1) : [] };
    if (offer.ask.length) program = program.rerun(drag.from);
    present(offer.ask.length > 0);
  }
  function pick(i2) {
    const at3 = offer?.shown[i2];
    if (!at3) return;
    at3.side.c = at3.c;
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
      if (e.type === "pointerup" && far < 4) explain({ kind: "html", reason: page ? "Backwrite could not find the exact place of this text in the HTML." : "This text is written in the HTML, not in this code, so there is nothing here to change." });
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
    const why2 = drag.moved && drag.stuck && stuckWhy(drag), short4 = drag.moved && drag.stuck && !drag.off && why2?.kind !== "limit" && drag.on.some((h) => Math.abs(lag(h, ...drag.next)) > 4);
    if (drag.moved && (drag.off || short4)) {
      program = program.rerun(drag.from);
      opts.onEdit?.({ ok: false, kind: "layout", reason: "The page would not let this shape follow the pointer, so nothing was changed.", ...short4 && why2, source: program.source, changes: [], choices: [], also: 0, commit: true });
    } else if (drag.moved) {
      const bad = program.mismatch();
      if (bad) {
        program = program.rerun(drag.from);
        opts.onEdit?.({ ok: false, reason: "Refused: tracing this program changes how it behaves (" + bad + ").", source: program.source, changes: [], choices: [], also: 0, commit: true });
      } else if (program.source === drag.from) report2(false);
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
    const over = textAt(e.target, e.clientX, e.clientY), t = presses(over, e) ? null : over, s = t ? null : shapeAt(e.target, e.clientX, e.clientY), el = t ? t.el : s?.el || null;
    if (el === lastHover && box2?.style.display === "block") return;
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
    else if (e.altKey && e.target.closest?.("button,[onclick],[role=button]") && outs().some((o) => o.html && o.kind === "text" && o.el.parentNode === e.target)) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const on = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up], ["click", cancelClick]];
  start2(source2);
  for (const [k, f] of on) doc.addEventListener(k, f, { passive: false, capture: true });
  doc.documentElement.addEventListener("pointerleave", leave);
  const picker2 = selection({ win, doc, root: root3, opts, finish: finish2, typing: () => input, busy: () => !!busy, program: () => program });
  return {
    get program() {
      return program;
    },
    get source() {
      return program.source;
    },
    /** Scripts that a page asks for and that were not given: what they do is not seen here. */
    get missing() {
      return page?.missing(program.source) ?? [];
    },
    set(src) {
      picker2.clear();
      start2(src);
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
      box2?.remove();
      input?.remove();
      page?.clear();
    }
  };
}
function site2(given3, opts, win) {
  const at3 = given3.page ?? "index.html", files = { ...given3.files };
  if (given3.html !== void 0) {
    files[at3] = given3.html;
    if (given3.css !== void 0) files["style.css"] = given3.css;
    if (given3.js !== void 0) files["script.js"] = given3.js;
  }
  if (typeof files[at3] !== "string") throw new Error(`There is no page called ${at3}.`);
  const more3 = given3.html === void 0 ? void 0 : { js: given3.js !== void 0 && "script.js", css: given3.css !== void 0 && "style.css" };
  const text = Object.entries(files).filter(([, t]) => typeof t === "string").map(([k, t]) => heading(k) + t).join(""), all4 = (s) => Object.fromEntries(split2(s).map((f) => [f.name, s.slice(f.start, f.end)]));
  const put4 = (x, s) => {
    if (!x || x.start === void 0) return x;
    const f = split2(s).find((f2) => x.start >= f2.start && x.start <= f2.end);
    return f ? { ...x, file: f.name, line: s.slice(f.start, x.start).split("\n").length, start: x.start - f.start, end: x.end - f.start } : x;
  };
  const say = (r) => {
    const now2 = all4(r.source), was = r.from === void 0 ? now2 : all4(r.from);
    opts.onEdit?.({ ...r, source: void 0, files: Object.fromEntries(Object.entries(now2).filter(([k, t]) => t !== was[k])), changes: (r.changes || []).map((c) => put4(c, r.source)), ...r.where && { where: put4(r.where, r.source) } });
  };
  const lock = (l) => /^(\w+:)?\/\//.test(l.file) || !!opts.locked?.(l);
  let app = null;
  app = live2(text, { ...opts, ...(opts.locked || Object.keys(files).some((k) => /^(\w+:)?\/\//.test(k))) && { locked: lock }, build: pageBuild(win, { file: at3, more: more3 }), onEdit: say, onHover: (l) => opts.onHover?.(l.map((x) => put4(x, app?.source ?? text))) });
  return Object.defineProperties({ get files() {
    return all4(app.source);
  } }, Object.getOwnPropertyDescriptors(app));
}

// src/tape.js
var CODE2 = { "+": 1, "-": 2, "*": 3, "/": 4, neg: 5, sin: 6, cos: 7, sqrt: 8, "**": 9, "%": 10, max: 11, min: 12, abs: 13, round: 14, floor: 14, ceil: 14, trunc: 14, fround: 14, "Date.at": 14, exp: 15, log: 16, atan2: 17, tan: 18 };
var ANY = 30;
var spot3 = (n) => {
  const p = flat(n.str)[0];
  return p?.t === "sub" ? p.s : 0;
};
var nameOf2 = (leaf) => leaf.t === "lit" ? leaf.id + "" : (textSource(leaf.str)?.id ?? "?") + ":" + spot3(leaf);
var isLeaf = (n) => n.t === "lit" ? typeof n.v === "number" : n.t === "parse" && typeof n.v === "number" && Number.isFinite(n.v) && !!textSource(n.str);
function stepOf(n) {
  if (n.t === "op") {
    const { args } = n;
    return args.every((a) => typeof u2(a) === "number") ? { args, f: OPS[n.op], code: CODE2[n.op] ?? ANY } : null;
  }
  if (n.t === "parse") {
    const p = flat(n.str), at3 = p.findIndex((x) => x.t === "fmt");
    if (at3 < 0 || p.some((x, i2) => i2 !== at3 && x.t !== "k" && x.t !== "lit") || typeof p[at3].num.v !== "number") return null;
    const a = p.slice(0, at3).map((x) => x.v).join(""), b = p.slice(at3 + 1).map((x) => x.v).join("");
    return { args: [p[at3].num], f: (v) => n.f(a + p[at3].f(v) + b), code: ANY };
  }
  if (n.t === "pick" && typeof n.args[1]?.v === "number") return { args: [n.args[1]], f: (v) => v, code: 14 };
  if (n.t === "fn" && n.args.some((a) => typeof a.v === "number")) {
    const on = n.args.filter((a) => typeof a.v === "number");
    return { args: on, f: (...v) => {
      let i2 = 0;
      return n.f(...n.args.map((a) => typeof a.v === "number" ? v[i2++] : a.v));
    }, code: ANY };
  }
  return null;
}
var u2 = (x) => x instanceof N ? x.v : x;
var Tape = class {
  /** `roots` are traced numbers. */
  constructor(roots) {
    const at3 = /* @__PURE__ */ new Map(), names5 = /* @__PURE__ */ new Map(), code2 = [], a = [], b = [], fs = [], more3 = [], first = [], leaves2 = [];
    this.names = names5;
    this.leaves = leaves2;
    const slot = (c, x, y, v, f, list3) => {
      code2.push(c);
      a.push(x);
      b.push(y);
      first.push(v);
      fs.push(f);
      more3.push(list3);
      return code2.length - 1;
    };
    const consts = /* @__PURE__ */ new Map(), fixed2 = (v) => {
      let i2 = consts.get(v);
      if (i2 === void 0) consts.set(v, i2 = slot(0, 0, 0, v));
      return i2;
    };
    const dep = this.dep = [];
    const visit = (root3) => {
      const stack = [[root3, null, 0]];
      while (stack.length) {
        const top = stack[stack.length - 1], n = top[0];
        if (at3.has(n)) {
          stack.pop();
          continue;
        }
        if (top[1] === null) {
          if (isLeaf(n) && !isLetter(n)) {
            const k = nameOf2(n);
            let i3 = names5.get(k);
            if (i3 === void 0) {
              names5.set(k, i3 = slot(0, 0, 0, n.v));
              dep[i3] = true;
              leaves2.push({ name: k, leaf: n, slot: i3 });
            }
            at3.set(n, i3);
            stack.pop();
            continue;
          }
          top[1] = stepOf(n);
          if (!top[1]) {
            at3.set(n, fixed2(n.v));
            stack.pop();
            continue;
          }
        }
        const s = top[1], args = s.args;
        while (top[2] < args.length && (!(args[top[2]] instanceof N) || at3.has(args[top[2]]))) top[2]++;
        if (top[2] < args.length) {
          stack.push([args[top[2]], null, 0]);
          continue;
        }
        stack.pop();
        const ins = args.map((x) => x instanceof N ? at3.get(x) : fixed2(x));
        if (!ins.some((i3) => dep[i3])) {
          at3.set(n, fixed2(n.v));
          continue;
        }
        const two2 = args.length <= 2 && s.code !== ANY, i2 = slot(two2 ? s.code : ANY, ins[0], ins[1] ?? -1, n.v, s.f, two2 ? null : ins);
        dep[i2] = true;
        at3.set(n, i2);
      }
    };
    for (const r of roots) visit(r);
    spend(code2.length);
    this.roots = roots.map((r) => at3.get(r));
    this.n = code2.length;
    this.code = Uint8Array.from(code2);
    this.a = Int32Array.from(a);
    this.b = Int32Array.from(b);
    this.fs = fs;
    this.more = more3;
    this.val = Float64Array.from(first);
    this.adj = new Float64Array(this.n);
    this.first = Float64Array.from(first);
  }
  /** Works everything out anew. `slots` are the places of the numbers that are given in `x`; the others stay as they are. */
  run(slots, x) {
    const { code: code2, a, b, fs, more: more3, val, n } = this;
    for (let i2 = 0; i2 < slots.length; i2++) val[slots[i2]] = x[i2];
    for (let i2 = 0; i2 < n; i2++) {
      const c = code2[i2];
      if (c === 0) continue;
      const p = val[a[i2]];
      switch (c) {
        case 1:
          val[i2] = p + val[b[i2]];
          break;
        case 2:
          val[i2] = p - val[b[i2]];
          break;
        case 3:
          val[i2] = p * val[b[i2]];
          break;
        case 4:
          val[i2] = p / val[b[i2]];
          break;
        case 5:
          val[i2] = -p;
          break;
        case 6:
          val[i2] = Math.sin(p);
          break;
        case 7:
          val[i2] = Math.cos(p);
          break;
        case ANY: {
          let v;
          try {
            v = fs[i2](...more3[i2].map((k) => val[k]));
          } catch {
            v = NaN;
          }
          val[i2] = typeof v === "number" ? v : NaN;
          break;
        }
        default:
          val[i2] = b[i2] < 0 ? fs[i2](p) : fs[i2](p, val[b[i2]]);
      }
    }
    spend(n >> 3);
    return this.roots.map((r) => val[r]);
  }
  reset() {
    this.val.set(this.first);
  }
  /** How root number `g` moves with each of `slots`, where `run` was last. */
  slope(g, slots) {
    const { code: code2, a, b, fs, more: more3, val, adj, dep } = this, top = this.roots[g];
    adj.fill(0, 0, top + 1);
    adj[top] = 1;
    for (let i2 = top; i2 >= 0; i2--) {
      const d = adj[i2], c = code2[i2];
      if (d === 0 || c === 0) continue;
      const x = a[i2], y = b[i2], p = val[x], q = y < 0 ? 0 : val[y];
      switch (c) {
        case 1:
          adj[x] += d;
          adj[y] += d;
          break;
        case 2:
          adj[x] += d;
          adj[y] -= d;
          break;
        case 3:
          adj[x] += d * q;
          adj[y] += d * p;
          break;
        case 4:
          adj[x] += d / q;
          adj[y] -= d * p / (q * q);
          break;
        case 5:
          adj[x] -= d;
          break;
        case 6:
          adj[x] += d * Math.cos(p);
          break;
        case 7:
          adj[x] -= d * Math.sin(p);
          break;
        case 8:
          adj[x] += d * 0.5 / (val[i2] || 1e-9);
          break;
        case 9:
          if (dep[x]) adj[x] += d * q * p ** (q - 1);
          if (dep[y] && p > 0) adj[y] += d * val[i2] * Math.log(p);
          break;
        case 10:
          adj[x] += d;
          adj[y] -= d * Math.trunc(p / q);
          break;
        case 11:
        case 12:
          adj[val[i2] === p ? x : y] += d;
          break;
        case 13:
          adj[x] += p < 0 ? -d : d;
          break;
        case 14:
          adj[x] += d;
          break;
        case 15:
          adj[x] += d * val[i2];
          break;
        case 16:
          adj[x] += d / p;
          break;
        case 17: {
          const r = p * p + q * q || 1e-9;
          adj[x] += d * q / r;
          adj[y] -= d * p / r;
          break;
        }
        case 18:
          adj[x] += d * (1 + val[i2] * val[i2]);
          break;
        default: {
          const l = more3[i2] || (y < 0 ? [x] : [x, y]), v = l.map((k) => val[k]);
          for (let j = 0; j < l.length; j++) if (dep[l[j]]) {
            const h = Math.max(Math.abs(v[j]) * 1e-3, 1e-3) * (Number.isInteger(val[i2]) ? 1e3 : 1), at3 = (z) => {
              const w = [...v];
              w[j] = z;
              try {
                return Number(fs[i2](...w));
              } catch {
                return NaN;
              }
            }, s = (at3(v[j] + h) - at3(v[j] - h)) / (2 * h);
            if (Number.isFinite(s)) adj[l[j]] += d * s;
          }
        }
      }
    }
    return slots.map((s) => s <= top ? adj[s] : 0);
  }
  /** For numbers that are angles: how much of a radian one of it is (1, or pi / 180). An angle goes into every sine that it
   *  reaches in the same measure, which a speed of turning does not. */
  angles() {
    const { code: code2, a, dep, leaves: leaves2 } = this, all4 = [];
    for (let i2 = 0; i2 < this.n; i2++) if ((code2[i2] === 6 || code2[i2] === 7 || code2[i2] === 18) && dep[a[i2]]) all4.push(a[i2]);
    const some2 = all4.length <= 8 ? all4 : Array.from({ length: 8 }, (_, i2) => all4[Math.floor(i2 * (all4.length - 1) / 7)]), out = /* @__PURE__ */ new Map(), odd3 = /* @__PURE__ */ new Set(), roots = this.roots;
    if (!some2.length) return out;
    this.reset();
    this.roots = some2;
    some2.forEach((_, i2) => {
      const d = this.slope(i2, leaves2.map((l) => l.slot));
      leaves2.forEach((l, j) => {
        const x = Math.abs(d[j]);
        if (!x) return;
        if (out.has(l.name) && Math.abs(out.get(l.name) - x) > 1e-9 * x) odd3.add(l.name);
        out.set(l.name, x);
      });
    });
    this.roots = roots;
    for (const n of odd3) out.delete(n);
    for (const [n, x] of out) if (Math.abs(x - 1) > 1e-9 && Math.abs(x - Math.PI / 180) > 1e-9) out.delete(n);
    return out;
  }
};

// src/pins.js
var WITHIN = 0.5;
var MANY3 = 4;
var FAR2 = 6;
var attempt8 = (f) => {
  try {
    return f();
  } catch (e) {
    if (e instanceof TooLong) throw e;
    return void 0;
  }
};
function numberIn2(n) {
  if (!(n instanceof N) || typeof n.v === "number") return n;
  const parts2 = flat(n), nums = parts2.filter((p) => p.t === "fmt");
  if (nums.length === 1 && typeof nums[0].num.v === "number" && !/\d/.test(parts2.filter((p) => p !== nums[0]).map((p) => p.v).join(""))) return nums[0].num;
  return !nums.length && /^\s*-?[\d.]+[a-z%]*\s*$/i.test(n.v) ? parseNode(n, parseFloat) : void 0;
}
function look4(p, { key, prop }) {
  const shape2 = p.film && typeof key === "string" && p.film.get(key);
  if (shape2) return shape2.part(prop ?? "text");
  const out = p.find(key);
  if (!out) return void 0;
  if (prop === void 0) return out.node ?? out.value;
  if (out.el) return numberIn2([...p.outputs.values()].filter((o) => o.el === out.el && o.name === prop && o.node).pop()?.node);
  let v = out.value;
  for (const k of String(prop).split(".")) {
    if (v === null || typeof v !== "object") return void 0;
    v = v[k];
  }
  return v;
}
function list2(p, pins, keep, tol) {
  const out = [];
  const one2 = (pin, i2, held) => {
    let key = pin.key ?? pin;
    const props = pin.to ? Object.entries(pin.to) : [[pin.prop, pin.value]];
    if (typeof key === "number") key = p.find(key)?.key ?? key;
    else if (typeof key === "object") key = [...p.outputs.values()].find((o) => o.el === key || o.key === key.key)?.key ?? key.key;
    for (const [prop, to] of props) {
      const o = { i: i2, held, key, prop }, now2 = look4(p, o);
      const value = held && to === void 0 ? u(now2) : to, place3 = prop !== void 0 && prop !== "text" && typeof u(now2) === "number" && (p.film?.get(key) || p.find(key)?.el);
      out.push({ ...o, value, was: u(now2), missing: now2 === void 0, within: pin.within ?? (place3 ? tol : null) });
    }
  };
  pins.forEach((x, i2) => one2(x, i2, false));
  keep.forEach((k, j) => {
    const key = k?.key ?? k, el = p.find(key)?.el, i2 = pins.length + j;
    const all4 = k?.prop !== void 0 || k?.to || !(p.film?.get(key) || el) ? null : p.film?.get(key) ? ["text", "x", "y", "r", "w", "h"].filter((n) => p.film.get(key).part(n) !== void 0) : [...new Set([...p.outputs.values()].filter((o) => o.el === el && o.name && typeof u(numberIn2(o.node)) === "number").map((o) => o.name))];
    if (all4?.length) all4.forEach((prop) => one2({ key, prop, within: k?.within }, i2, true));
    else one2(k, i2, true);
  });
  return out;
}
function pieces2(n, text) {
  const parts2 = flat(n), slots = parts2.filter((p) => p.t === "fmt");
  if (!slots.length) return null;
  const m = new RegExp("^" + parts2.map((p) => p.t === "fmt" ? "(.+?)" : p.v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("") + "$", "s").exec(text);
  if (!m) return null;
  const out = slots.map((p, i2) => m[i2 + 1] === p.v ? { num: p.num, target: p.num.v, accept: (x) => attempt8(() => p.f(x)) === p.v } : numberGoal(p, m[i2 + 1]));
  return out.every((g) => g && typeof g.num.v === "number") ? out : null;
}
function goalsOf(p, pin) {
  const n = look4(p, pin), size2 = (v2) => Math.max(Math.abs(v2), 1e-6) * 1e-6;
  if (n === void 0) return null;
  if (!(n instanceof N)) return stands2(p, pin) ? [] : null;
  const v = n.v;
  if (typeof v === "number") {
    const target = typeof pin.value === "number" ? pin.value : typedNumber(String(pin.value));
    if (!Number.isFinite(target)) return null;
    return pin.within ? [{ pin, num: n, target, accept: (x) => Math.abs(x - target) <= pin.within, w: pin.within, far: true }] : [{ pin, num: n, target, accept: (x) => x === target, w: size2(target || v), far: true }];
  }
  if (typeof v !== "string") return stands2(p, pin) ? [] : null;
  const text = String(pin.value), got = pieces2(n, text);
  if (got) return got.map((g) => ({ ...g, pin, w: size2(g.target) }));
  if (text === v) return [];
  const all4 = textGoals(n, text, together2), lit = all4.find((g) => g.lit && !g.key), num2 = all4.find((g) => g.num && g.accept && typeof g.num.v === "number");
  return lit ? [{ pin, lit: lit.lit, text: lit.text }] : num2 ? [{ ...num2, pin, w: size2(num2.target) }] : null;
}
function stands2(p, pin) {
  const n = look4(p, pin);
  if (n === void 0) return false;
  const v = u(n);
  if (pin.within) return typeof v === "number" && Math.abs(v - pin.value) <= pin.within;
  if (v === pin.value) return true;
  return p.matches({ value: v, node: n instanceof N ? n : null }, pin.value);
}
function declared(ast) {
  const how = /* @__PURE__ */ new Map();
  let lets = 0;
  (function walk3(n, kind) {
    if (n.type === "VariableDeclaration") {
      kind = n.kind;
      for (const d of n.declarations) if (d.init) {
        const x = d.init.type === "UnaryExpression" ? d.init.argument : d.init;
        if (typeof x.value === "number") {
          if (n.kind === "let") lets++;
        }
        how.set(x.start, n.kind);
      }
    }
    if (n.type === "AssignmentExpression") how.set(n.right.start, n.operator === "=" ? "set" : "step");
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(ast);
  return { how, lets };
}
var FIXED = /^[A-Z][A-Z0-9_]*$|^(g|grav|gravity|mass|friction|fps|dt|delta|timestep)$/;
var ROLE2 = { data: 0, setting: 0.35, named: 0.8, arg: 2, formula: 3.6, seed: 1.2 };
function candidates2(p, tape, goals, feeds, locked, pins) {
  const { how, lets } = declared(p.ast), fair = [], soft = [], shut = [];
  const early = /* @__PURE__ */ new Set(), scene = /* @__PURE__ */ new Set(), when = p.film && Math.max(...pins.filter((x) => !x.held).map((x) => +String(x.key).split(".")[0]));
  if (p.film && p.film.frames > 2) {
    const [mid, far] = [p.film.frames >> 1, when > 0 ? when : p.film.frames - 1];
    const moved = (tape2, l) => Math.max(...tape2.roots.map((_, i2) => Math.abs(tape2.slope(i2, [l.slot])[0])));
    const later = new Map(tape.leaves.map((l) => [l.name, moved(tape, l)])), same3 = (a, b) => a && b && a.points.length === b.points.length && a.points.every((p2, i2) => p2.every((v, j) => u(v) === u(b.points[i2][j])));
    let start2 = 0;
    while (start2 < when && !p.film.of(start2).length) start2++;
    for (const [i2, s] of p.film.of(start2).entries()) {
      const own8 = s.points.flat().filter((n) => n instanceof N);
      if (!own8.length) continue;
      const t = new Tape(own8), still2 = same3(s, p.film.get(far + "." + i2)) && same3(s, p.film.get(mid + "." + i2));
      for (const l of t.leaves) if (still2) scene.add(l.name);
      else if (when > start2 && moved(t, l) > 0.25 * (later.get(l.name) ?? 0)) early.add(l.name);
    }
  }
  const owner2 = (l) => /^(.+)\.[^.]+$/.exec(l?.label ?? "")?.[1], owners = new Set([...scene].map((n) => owner2(p.lits[+n.split(":")[0]])).filter(Boolean));
  const angles = tape.angles();
  for (const { name, leaf, slot } of tape.leaves) {
    const id3 = +name.split(":")[0], lit = p.lits[id3];
    if (!lit || lit.role === "loop" || lit.never || leaf.t === "lit" && keysFrom(goals[0].num, leaf)[0]) continue;
    if (locked(lit)) {
      shut.push(lit);
      continue;
    }
    const inText = leaf.t !== "lit", c = { kind: "number", leaf, lit, from: leaf.v, inText, role: inText ? !leaf.data && /[<>{:=]/.test(lit.value) && lit.kind === "tpl" ? "formula" : "data" : lit.role, label: lit.label };
    const roots = goals.filter((g, i2) => feeds[i2].has(name)).map((g) => ({ ...c, goal: g.num })), v = { name, leaf, slot, lit, c, angle: angles.get(name), early: early.has(name) };
    v.cost = (ROLE2[c.role] ?? 1) + (c.role === "seed" && leaf.v === 0 ? 1.5 : 0) + (early.has(name) ? 1.5 : 0) + (lets && how.get(lit.start) === "const" ? 0.5 : 0) + (FIXED.test(lit.label.replace(/^.*\./, "")) ? 0.3 : 0) + ({ set: 2.5, step: 1.5 }[how.get(lit.start)] ?? 0) + (leaf.v === 0 || Math.abs(leaf.v) === 1 ? 0.4 : 0) + (owners.has(owner2(lit)) ? 1 : 0);
    v.fixed = lets > 0 && how.get(lit.start) === "const";
    if (roots.some((r) => fakes(r, r.goal))) continue;
    if (scene.has(name)) {
      v.scene = true;
      soft.push(v);
      continue;
    }
    if (lit.works && roots.some((r) => works(r, r.goal)) || lit.soft) soft.push(v);
    else fair.push(v);
  }
  const sort = (l) => l.sort((a, b) => a.cost - b.cost || a.lit.start - b.lit.start);
  return { fair: sort(fair), soft: sort(soft), shut };
}
function apart2(a, b, angle) {
  if (a === b) return 0;
  if (angle) return Math.abs(b - a) * angle;
  if (a === 0) return Math.log1p(Math.abs(b));
  if (b === 0) return 2;
  return Math.abs(Math.log(Math.abs(b / a))) + (a * b < 0 ? 3 : 0);
}
function linear(A, b) {
  const n = b.length;
  for (let i2 = 0; i2 < n; i2++) {
    let m = i2;
    for (let r = i2 + 1; r < n; r++) if (Math.abs(A[r][i2]) > Math.abs(A[m][i2])) m = r;
    if (!(Math.abs(A[m][i2]) > 0)) return null;
    [A[i2], A[m]] = [A[m], A[i2]];
    [b[i2], b[m]] = [b[m], b[i2]];
    for (let r = i2 + 1; r < n; r++) {
      const f = A[r][i2] / A[i2][i2];
      if (f) {
        for (let c = i2; c < n; c++) A[r][c] -= f * A[i2][c];
        b[r] -= f * b[i2];
      }
    }
  }
  for (let i2 = n; i2--; ) {
    for (let c = i2 + 1; c < n; c++) b[i2] -= A[i2][c] * b[c];
    b[i2] /= A[i2][i2];
  }
  return b;
}
var off2 = (goals, v) => {
  let s = 0;
  for (let i2 = 0; i2 < goals.length; i2++) {
    const d = (v[i2] - goals[i2].target) / goals[i2].w * (goals[i2].hard || 1);
    s += d * d;
  }
  return Number.isNaN(s) ? Infinity : s;
};
function descend(tape, goals, slots, x, turns2 = 40) {
  let v = tape.run(slots, x), err = off2(goals, v), brake = 1e-3;
  x = [...x];
  for (let t = 0; t < turns2 && err > 1e-6; t++) {
    const J = goals.map((g, i2) => tape.slope(i2, slots).map((d) => d / g.w * (g.hard || 1))), r = goals.map((g, i2) => (v[i2] - g.target) / g.w * (g.hard || 1)), k = slots.length;
    if (J.some((row) => row.some((d) => !Number.isFinite(d)))) break;
    const H2 = slots.map((_, i2) => slots.map((_2, j) => J.reduce((s, row) => s + row[i2] * row[j], 0))), b = slots.map((_, i2) => -J.reduce((s, row, g) => s + row[i2] * r[g], 0));
    let better = false;
    for (let tries = 0; tries < 8; tries++) {
      const d = linear(H2.map((row, i2) => row.map((h, j) => i2 === j ? h * (1 + brake) + 1e-300 : h)), [...b]);
      if (d) {
        const y = x.map((a, i2) => {
          const far = 1.5 * Math.max(Math.abs(a), 1);
          return a + Math.max(-far, Math.min(far, d[i2]));
        }), w = tape.run(slots, y), e = off2(goals, w);
        if (e < err) {
          better = err - e > 1e-9 * err;
          x = y;
          v = w;
          err = e;
          brake = Math.max(brake / 8, 1e-12);
          break;
        }
      }
      brake = Math.max(brake * 6, 1e-6);
    }
    if (!better) break;
    if (k === 0) break;
    tape.run(slots, x);
  }
  return { x, err };
}
var digits4 = (x, d) => Number(x.toFixed(Math.min(Math.max(d, 0), 100)));
function shorten(tape, goals, slots, x, from2, good) {
  const least = x.map((a) => a === 0 ? 0 : Math.max(0, -Math.floor(Math.log10(Math.abs(a))))), k = x.length, loose2 = goals.every((g) => g.far && g.pin.within);
  const near2 = (a, d) => {
    const c = digits4(a, d), s = 10 ** -d;
    return [c, digits4(c + s, d), digits4(c - s, d)];
  };
  const ok = (y) => y.every(Number.isFinite) && good(tape.run(slots, y));
  const all4 = function* (lists, i2 = 0, head = []) {
    if (i2 === k) {
      yield head;
      return;
    }
    for (const y of lists[i2]) yield* all4(lists, i2 + 1, [...head, y]);
  };
  const best = (lists) => {
    let b = null, e = Infinity;
    for (const y of all4(lists)) if (ok(y)) {
      const n = off2(goals, tape.roots.map((r) => tape.val[r]));
      if (n < e) {
        e = n;
        b = y;
      }
    }
    return b;
  };
  const shares = function* (n, sum3) {
    if (n === 1) {
      yield [sum3];
      return;
    }
    for (let i2 = 0; i2 <= sum3; i2++) for (const r of shares(n - 1, sum3 - i2)) yield [i2, ...r];
  };
  if (loose2) {
    tape.run(slots, x);
    const J = goals.map((g, i2) => tape.slope(i2, slots).map((d) => d / g.w)), r0 = goals.map((g, i2) => (tape.val[tape.roots[i2]] - g.target) / g.w);
    const might = (y) => goals.every((g, i2) => {
      let r = r0[i2];
      for (let j = 0; j < k; j++) r += J[i2][j] * (y[j] - x[j]);
      return !(Math.abs(r) > Math.abs(r0[i2]) + 1.2);
    });
    for (let sum3 = 0; sum3 <= 5 * k; sum3++) {
      let found = null, e = Infinity;
      for (const more3 of shares(k, sum3)) for (const y of all4(x.map((a, i2) => near2(a, least[i2] + more3[i2])))) if (might(y) && ok(y)) {
        const n = off2(goals, tape.roots.map((r) => tape.val[r]));
        if (n < e) {
          e = n;
          found = y;
        }
      }
      if (found) return found;
    }
  } else for (let d = 0; d <= 16; d++) {
    const y = best(x.map((a, i2) => near2(a, least[i2] + d)));
    if (y) return y;
  }
  if (ok(x)) return x;
  const bits4 = (a) => {
    const s = Math.max(Math.abs(a), 1e-300) * 2 ** -53, l = [a];
    for (let i2 = 1; i2 <= 3; i2++) l.push(a + i2 * s, a - i2 * s);
    return l;
  };
  return best(x.map(bits4));
}
var STEPS2 = [-1, -0.4, 0.1, 0.3, 0.5, 0.7, 0.85, 1.15, 1.35, 1.6, 2, 2.6, 3.5];
var FEW = [-1, 0.3, 0.6, 1.5, 2.2];
var LONE = [...STEPS2, ...Array.from({ length: 15 }, (_, i2) => i2 < 7 ? -1.5 - i2 / 2 : i2 - 3)];
var around5 = (v, l) => v === 0 ? [0, 0.1, -0.1, 1, -1, 5, -5, 30, -30].slice(0, l.length) : [v, ...l.map((s) => v * s)];
var Search = class {
  constructor(p, pins, opts) {
    const own8 = p.opts.locked || (() => false), more3 = opts.locked || (() => false);
    Object.assign(this, { base: p, pins, opts, locked: (l) => !!own8(l) || !!more3(l), end: Date.now() + (opts.time ?? 1500), last: p, runs: 0, tried: 0, closest: null, seen: /* @__PURE__ */ new Map() });
  }
  get over() {
    return Date.now() > this.end;
  }
  run(source2) {
    this.runs++;
    return this.last = this.last.rerun(source2);
  }
  /** What each pin asks for in this run. */
  ask(p, held) {
    const all4 = this.pins.map((x) => goalsOf(p, x));
    if (all4.some((g) => !g)) return null;
    const goals = all4.flat(), nums = goals.filter((g) => g.num);
    return { nums, texts: goals.filter((g) => g.lit), tape: nums.length ? new Tape(nums.map((g) => g.num)) : null };
  }
  write(vars, x) {
    const edits = [], texts3 = this.texts || [];
    for (const [i2, v] of vars.entries()) {
      if (x[i2] === v.leaf.v) continue;
      const e = editFor(v.leaf, x[i2], this.base.lits);
      if (!e || e.more?.length) return null;
      edits.push(e);
    }
    for (const g of texts3) {
      const lit = this.base.lits[g.lit.id], q = lit.kind === "tpl" ? null : lit.raw[0];
      edits.push({ lit, start: lit.start, end: lit.end, text: lit.write ? lit.write(g.text) : q ? JSON.stringify(g.text).slice(1, -1).replace(/\\"/g, '"').replaceAll(q, "\\" + q).replace(/^|$/g, q) : g.text.replace(/[\\`]|\$\{/g, "\\$&"), from: lit.value, to: g.text, kind: "text" });
    }
    if (!edits.length) return null;
    const [first, ...more3] = edits;
    return { edits, source: splice(this.base.source, { ...first, more: more3 }) };
  }
  /**
   * From these values to ones that a real run agrees with. `near`: as close as it gets, when nothing does it.
   * Gives { program, x, source, edits } or null.
   */
  settle(vars, x, from2 = null, near2 = false) {
    let p = from2 || this.base, left2 = Infinity, best = null;
    if (!from2 && vars.some((v, i2) => x[i2] !== v.leaf.v)) {
      const w = this.write(vars, x);
      if (!w) return null;
      try {
        p = this.run(w.source);
      } catch (e) {
        if (e instanceof TooLong) throw e;
        return null;
      }
      if (p.error && !this.base.error) return null;
    }
    for (let turn2 = 0, most2 = this.opts.only ? 5 : 8; turn2 < most2; turn2++) {
      const a = this.ask(p);
      if (!a?.tape) break;
      const slots = vars.map((v) => a.tape.names.get(v.name));
      if (slots.some((s) => s === void 0)) break;
      const goals = near2 ? a.nums.map((g) => g.pin.held || !g.far ? { ...g, hard: 50 } : { ...g, w: g.pin.within || Math.max(Math.abs(g.target), 1) * 0.01 }) : a.nums;
      const got = descend(a.tape, goals, slots, x);
      const most3 = Math.sqrt(got.err) + 0.15, good = near2 ? (v) => goals.every((g, i2) => !g.hard || g.accept(v[i2])) && Math.sqrt(off2(goals, v)) <= most3 : (v) => goals.every((g, i2) => g.accept(v[i2]));
      const y = got.x.every(Number.isFinite) && shorten(a.tape, goals, slots, got.x, vars.map((v) => v.leaf.v), good);
      if (!near2 && !y && got.err > goals.length) {
        this.note(vars, got.x, got.err);
        break;
      }
      const z = y || got.x, w = this.write(vars, z);
      if (!w) break;
      let q;
      try {
        q = this.run(w.source);
      } catch (e2) {
        if (e2 instanceof TooLong) throw e2;
        break;
      }
      if (q.error && !this.base.error) break;
      if (!near2 && this.pins.every((pin) => stands2(q, pin))) return { program: q, x: z, ...w };
      const b = this.ask(q);
      if (!b) break;
      const e = off2(near2 ? b.nums.map((g) => g.pin.held || !g.far ? { ...g, hard: 50 } : g) : b.nums, b.nums.map((g) => g.num.v));
      if (near2 && this.pins.every((pin) => !pin.held || stands2(q, pin)) && (!best || e < best.err)) best = { program: q, x: z, err: e, ...w };
      if (!(e < left2 * 0.7) && turn2 > 1 || this.over) break;
      left2 = Math.min(left2, e);
      p = q;
      x = z;
    }
    return near2 ? best : null;
  }
  note(vars, x, err) {
    const l = this.near ||= [];
    l.push({ vars, x, err });
    l.sort((a, b) => a.err - b.err);
    if (l.length > 6) l.pop();
  }
  /** How far a set of values is from today's, and how likely its numbers are to be meant: the lower the better. A share
   *  such as 0.98 stays below 1, and a small whole number without a name, an index or a side, whole. */
  price(vars, x) {
    return vars.reduce((s, v, i2) => {
      const a = v.leaf.v, b = x[i2];
      return s + v.cost + apart2(a, b, v.angle) + (Number.isInteger(a) && !Number.isInteger(b) ? v.lit.whole || Math.abs(a) < 10 && v.c.role === "data" && /^$|\]$/.test(v.lit.label) ? 2 : 0.2 : 0) + (Math.abs(a) < 1 && Math.abs(a) > 0.5 && Math.abs(b) >= 1 ? 1.5 : 0);
    }, 0);
  }
  /** Would a person make this change? See honest.js. */
  fair(vars, x) {
    if (vars.some((v, i2) => v.fixed && v.leaf.v * x[i2] < 0)) return "soft";
    for (const [i2, v] of vars.entries()) for (const g of this.first.nums) {
      const c = { ...v.c, to: x[i2], goal: g.num };
      if (!new Set(v.on).has(g)) continue;
      const root3 = look4(this.base, g.pin);
      if (never(c, root3) || fakes(c, g.num)) return "never";
      if (onlyPicked(c, root3) || attempt8(() => caption(this.base.ast, this.base.lits, c, root3, this.locked))) return "soft";
    }
    return "fair";
  }
  take(vars, r, list3, asked2) {
    if (!r) return;
    if (!asked2 && !(this.opts.least > 1) && vars.some((v, i2) => r.x[i2] === v.leaf.v)) return;
    const kind = this.fair(vars, r.x);
    if (kind === "never") return;
    const film2 = r.program.film, reads2 = film2 ? film2.shapes.flatMap((s) => s.points.flatMap((p) => p.map(Number))) : JSON.stringify([...r.program.snapshot()]), price = this.price(vars, r.x);
    const alike4 = (o) => film2 ? o.vars.map((v) => v.name).join() === vars.map((v) => v.name).join() && o.reads.length === reads2.length && reads2.every((v, i2) => Math.abs(v - o.reads[i2]) < 3) : o.reads === reads2, same3 = list3.find(alike4);
    if (same3 && same3.price <= price) return;
    const bad = this.opts.choices === false && this.base.film ? null : r.program.mismatch();
    if (bad) {
      this.unsafe = bad;
      return;
    }
    if (same3) list3.splice(list3.indexOf(same3), 1);
    list3.push({ vars, x: r.x, source: r.source, edits: r.edits, program: r.program, price, reads: reads2, soft: kind === "soft" || price > FAR2 * vars.length || vars.some((v, i2) => v.early && v.leaf.v * r.x[i2] < 0), wild: kind !== "soft" });
  }
  *sets(l, k, from2 = 0, head = []) {
    if (head.length === k) {
      yield head;
      return;
    }
    for (let i2 = from2; i2 < l.length; i2++) if (!head.some((h) => h.lit === l[i2].lit)) yield* this.sets(l, k, i2 + 1, [...head, l[i2]]);
  }
  /** Places to start from: where the picture, really drawn, is nearest to what was asked. */
  starts(vars, few) {
    const { tape, nums } = this.first, slots = vars.map((v) => v.slot), keys = /* @__PURE__ */ new Map(), l = few ? FEW : vars.length === 1 ? LONE : STEPS2;
    const axes = vars.map((v) => around5(v.leaf.v, l).sort((a, b) => a - b)), size2 = axes.map((a) => a.length);
    const draw = few ? null : this.base.opts.probe?.(this.base, vars.map((v) => v.lit)), frame = Math.max(...this.pins.map((x) => +String(x.key).split(".")[0])), easy = draw && vars.every((v) => v.leaf.t === "lit") && this.pins.every((x) => x.within && String(x.key).split(".")[0] == frame);
    const err = (x) => {
      if (easy) {
        const s = draw(x, frame);
        if (!s) return Infinity;
        let e2 = 0;
        for (const pin of this.pins) {
          const v = u(s.get(pin.key)?.part(pin.prop));
          e2 += typeof v === "number" ? ((v - pin.value) / pin.within) ** 2 : Infinity;
        }
        return e2;
      }
      return off2(nums, tape.run(slots, x));
    };
    const at3 = (i2) => {
      let k = i2;
      return axes.map((a, j) => {
        const v = k % size2[j];
        k = Math.floor(k / size2[j]);
        return v;
      });
    }, total = size2.reduce((a, b) => a * b, 1), e = new Array(total);
    for (let i2 = 0; i2 < total; i2++) {
      if ((i2 & 15) === 0 && this.over) return [];
      e[i2] = err(at3(i2).map((v, j) => axes[j][v]));
    }
    let step2 = 1;
    const steps = size2.map((s) => {
      const x = step2;
      step2 *= s;
      return x;
    }), out = [];
    for (let i2 = 0; i2 < total; i2++) {
      const v = at3(i2);
      if (Number.isFinite(e[i2]) && v.every((c, j) => (c === 0 || e[i2 - steps[j]] >= e[i2]) && (c === size2[j] - 1 || e[i2 + steps[j]] >= e[i2]))) out.push({ e: e[i2], x: v.map((c, j) => axes[j][c]) });
    }
    return out.sort((a, b) => a.e - b.e).slice(0, few ? 2 : 4).map((o) => o.x);
  }
  find() {
    const { base: p, opts } = this, first = this.first = this.ask(p), most2 = opts.most ?? 3;
    if (!first) return { list: [] };
    this.texts = [...new Map(first.texts.map((g) => [g.lit.id, g])).values()];
    if (first.texts.some((g) => this.texts.find((t) => t.lit.id === g.lit.id).text !== g.text)) return { list: [], torn: true };
    const lit = this.texts.map((g) => p.lits[g.lit.id]).find(this.locked);
    if (lit) return { list: [], shut: [lit] };
    for (const g of this.texts) {
      const l2 = p.lits[g.lit.id], c = { kind: "text", lit: l2, start: l2.start, end: l2.end, from: l2.value, to: g.text, text: "" }, root3 = look4(p, g.pin);
      if (never(c, root3) || attempt8(() => caption(p.ast, p.lits, c, root3, this.locked))) return { list: [], caption: l2 };
    }
    if (this.texts.length) {
      const w = this.write([], []), q = w && this.run(w.source);
      if (q && !q.error && this.pins.every((x) => stands2(q, x)) && !q.mismatch()) return { list: [{ vars: [], x: [], ...w, program: q, price: 0 }] };
    }
    if (!first.tape || !first.tape.leaves.length) return { list: [] };
    const feeds = first.nums.map((g) => new Set(new Tape([g.num]).leaves.map((l2) => l2.name)));
    const { fair, soft, shut } = candidates2(p, first.tape, first.nums, feeds, this.locked, this.pins), miss = first.nums.filter((g) => !g.accept(g.num.v));
    for (const v of [...fair, ...soft]) v.on = first.nums.filter((g, i2) => feeds[i2].has(v.name));
    this.fairs = fair;
    this.shut = shut;
    let l = fair;
    if (opts.prefer?.length) {
      const vars = opts.prefer.map((n) => fair.find((v) => v.name === n)), found2 = [];
      if (vars.every(Boolean)) {
        const w = opts.warm, warm = w?.program && w.numbers?.join() === opts.prefer.join() ? w : null;
        this.take(vars, this.settle(vars, warm ? warm.values : vars.map((v) => v.leaf.v), warm?.program), found2, true);
        if (!found2.length && warm) this.take(vars, this.settle(vars, vars.map((v) => v.leaf.v)), found2, true);
        if (found2.length && opts.choices === false) return { list: found2 };
        this.own = found2[0];
      }
      if (opts.only) {
        this.fairs = vars.filter(Boolean);
        this.warm = opts.warm;
        return { list: found2, shut };
      }
    }
    const search2 = (l2, most3) => {
      const list3 = this.own ? [this.own] : [];
      for (let k = this.own ? this.own.vars.length : opts.least ?? 1; k <= Math.min(most3, l2.length); k++) {
        const sets = [...this.sets(l2.slice(0, k === 3 ? 9 : 16), k)].filter((s) => miss.every((g) => s.some((v) => v.on.includes(g))) && s.every((v) => v.on.length)).sort((a, b) => a.reduce((s, v) => s + v.cost, 0) - b.reduce((s, v) => s + v.cost, 0)).slice(0, 80);
        const had = list3.length, sum3 = (s) => s.reduce((n, v) => n + v.cost, 0);
        const done = (s) => this.over || list3.length - had >= (opts.choices === false ? 1 : MANY3) && (!s || sum3(s) >= Math.min(...list3.map((r) => r.price)));
        const rough2 = function* () {
          for (const s of sets) yield { s, ...descend((first.tape.reset(), first.tape), first.nums, s.map((v) => v.slot), s.map((v) => v.leaf.v), 20) };
        };
        for (const { s, x, err } of rough2()) {
          if (done(s)) break;
          if (s === this.own?.vars) continue;
          if (err > first.nums.length * 1.5 && !this.bends(s)) {
            this.note(s, x, err);
            continue;
          }
          this.tried++;
          this.take(s, this.settle(s, s.map((v) => v.leaf.v)), list3);
        }
        if (list3.length === had) for (const s of sets.slice(0, 24)) {
          if (done(s)) break;
          for (const x of this.starts(s, k > 2)) {
            if (done()) break;
            this.take(s, this.settle(s, x), list3);
          }
        }
        if (list3.length && opts.choices !== false) {
          for (const s of /* @__PURE__ */ new Set([sets[0], [...list3].sort((a, b) => a.price - b.price)[0].vars])) if (s.length === k) {
            for (const x of this.starts(s, k > 2)) if (!this.over) this.take(s, this.settle(s, x), list3);
          }
        }
        if (list3.some((r) => !r.soft && r.price < 1.8 + 1.2 * k) || this.over) break;
      }
      return list3.sort((a, b) => (b === this.own) - (a === this.own) || a.price - b.price);
    };
    let found = search2(l, most2);
    const ok = found.filter((r) => !r.soft);
    if (ok.length) return { list: ok.filter((r) => r.price < ok[0].price + 2).slice(0, MANY3 + 1), shut };
    if (!found.length && soft.length && !this.over && opts.choices !== false) {
      this.own = null;
      found = search2([...fair, ...soft].slice(0, 8), Math.min(most2, 2)).map((r) => ({ ...r, soft: true }));
    }
    return { list: [], soft: found, shut };
  }
  /** Checks in the code can go another way, so that today's formula says little. Worth a run when the program is small. */
  bends() {
    return !!this.base.film && this.runs < 12;
  }
  /** As close as it gets. */
  reach() {
    const l = this.near || [];
    let best = null;
    if (this.opts.only) {
      const vars = this.fairs, w = this.warm, on = w?.program && w.numbers.length === vars.length;
      const r = vars.length && (on && this.settle(vars, w.values, w.program, true) || this.settle(vars, vars.map((v) => v.leaf.v), null, true));
      return r && this.fair(vars, r.x) !== "never" && !r.program.mismatch() ? { ...r, vars } : null;
    }
    for (const s of this.fairs?.length ? [...this.sets(this.fairs.slice(0, 4), Math.min(this.opts.most ?? 3, this.fairs.length, 2))].slice(0, 4) : []) if (!l.some((o) => o.vars.map((v) => v.name).join() === s.map((v) => v.name).join())) l.push({ vars: s, x: s.map((v) => v.leaf.v), err: Infinity });
    for (const { vars, x } of l.slice(0, 5)) for (const from2 of [x, vars.map((v) => v.leaf.v), ...best && vars.length > 1 || this.over ? [] : this.starts(vars, vars.length > 2).slice(0, 2)]) {
      if (this.over && best) break;
      if (!from2.every(Number.isFinite)) continue;
      const r = this.settle(vars, from2, null, true);
      if (!r) continue;
      const price = this.price(vars, r.x);
      if (price > FAR2 * vars.length) continue;
      r.far = Math.sqrt(r.err) * (1 + 3e-3 * price);
      if (r.far >= (best?.far ?? Infinity) || this.fair(vars, r.x) !== "fair" || r.program.mismatch()) continue;
      best = { ...r, vars };
    }
    return best;
  }
};
var line = (src, at3) => src.slice(0, at3).split("\n").length;
function told(p, r, program) {
  const now2 = program?.lits;
  return r.edits.map((e) => {
    const l = now2?.[e.lit.id] ?? e.lit;
    return { id: e.lit.id, label: e.lit.label, start: l.start, end: l.end, before: e.lit.raw, after: now2 ? l.raw : e.text, from: e.from, to: e.to, line: line(p.source, e.start) };
  });
}
var shape = (p, r) => ({ source: r.source, price: r.price, distance: r.vars.reduce((s, v, i2) => s + apart2(v.leaf.v, r.x[i2], v.angle), 0), changes: told(p, r, r.program), numbers: r.vars.map((v) => v.name), values: r.x, ...r.soft && { works: true } });
Program.prototype.pin = function(pins, opts = {}) {
  const base = this, end = Date.now() + Math.max(EDIT, (opts.time ?? 1500) + 2e3), all4 = list2(this, [].concat(pins), [].concat(opts.keep ?? []), opts.within ?? WITHIN);
  const no = (o) => ({ ok: false, ...o, source: base.source });
  const quit = (r) => {
    full2();
    return { program: size2 ? base : base.back(), ...r };
  };
  const lost2 = all4.find((x) => x.missing);
  if (lost2) return { ...no({ kind: "gone", reason: "That output no longer exists." }), program: this };
  if (this.late && !this.film) return { ...no({ kind: "late", reason: "This program goes on after its first run, and several outputs at once can only be changed in one that is done." }), program: this };
  if (all4.every((x) => stands2(this, x))) return { ok: true, unchanged: true, source: this.source, program: this, changes: [], choices: [], numbers: [], values: [] };
  const size2 = this.film && this.opts.film, frames = size2?.frames, full2 = () => {
    if (size2) size2.frames = frames;
  };
  try {
    return within(end, () => {
      if (size2 && !opts.only) size2.frames = Math.max(...all4.map((x) => +String(x.key).split(".")[0]));
      const s = new Search(this, all4, opts), { list: found, soft, shut, torn, caption: only } = s.find();
      while (found.length) {
        const r = found[0];
        if (size2) size2.frames = frames;
        const q = (!size2 || opts.only) && s.last === r.program ? r.program : s.run(r.source);
        if (size2 && (q.error && !this.error || !all4.every((x) => stands2(q, x)) || q.mismatch())) {
          found.shift();
          continue;
        }
        const also = q.film ? [] : compare(this.snapshot(), q.snapshot(), all4[0].key).also.filter((a) => !all4.some((x) => x.key === a.key));
        return { ok: true, ...shape(this, r), program: q, choices: found.map((f) => shape(this, f)), chosen: 0, also, runs: s.runs };
      }
      if (opts.explain === false) return quit(no({ kind: "none", reason: "Backwrite found no numbers in your code that do this." }));
      return quit(this.film || !s.unsafe ? refuse2(this, all4, opts, s, { soft, shut, torn, only }, no) : no({ kind: "unsafe", reason: `Refused: tracing this program changes how it behaves (${s.unsafe}).` }));
    });
  } catch (e) {
    if (!(e instanceof TooLong)) throw e;
    return quit(no({ kind: "slow", reason: "Checking this took too long, so nothing was changed." }));
  } finally {
    full2();
  }
};
function refuse2(p, all4, opts, s, { soft = [], shut = [], torn, only }, no) {
  if (only) return no({ kind: "caption", reason: `${nameLit(p.source, only).replace(/^./, (c) => c.toUpperCase())} is only a caption or a table that the code looks things up in, so changing it alone would leave the rest as it is.` });
  const plain2 = all4.filter((x) => !stands2(p, x)).find((x) => {
    const n = look4(p, x);
    return !(n instanceof N) || !torn && !s.fairs?.length && !shut.length && !soft.length;
  });
  if (plain2) {
    const n = look4(p, plain2);
    return no({ kind: n?.d >= LOST ? "much" : "unknown", reason: n?.d >= LOST ? "This number takes more steps to work out than Backwrite can follow, so it can't find what to change." : "This did not come from a number or text in your code that Backwrite can find." });
  }
  if (!s.fairs?.length && shut.length && !soft.length) return no({ kind: "locked", reason: shut.length === 1 ? `This can only come from ${nameLit(p.source, shut[0])}, which is locked.` : "Everything that could change this is locked." });
  const most2 = Math.min(opts.most ?? 3, Math.max(s.fairs?.length ?? 0, 1)), open2 = shut.length ? "unlocked " : "", late2 = s.over;
  const groups = [...new Set(all4.map((x) => x.i))], conflicts = [];
  if (groups.length > 1 && !opts.only) for (const g of groups) {
    const rest2 = all4.filter((x) => x.i !== g);
    if (rest2.every((x) => stands2(p, x))) continue;
    const t = new Search(p, rest2, { ...opts, choices: false, prefer: void 0, time: 500 });
    t.last = s.last;
    const { list: got } = t.find();
    s.last = t.last;
    if (got.length) conflicts.push({ pin: g, held: all4.find((x) => x.i === g).held, without: shape(p, got[0]) });
  }
  s.end = Date.now() + (opts.only ? 150 : 700);
  const r = torn ? null : s.reach();
  const nearest = r && { ...shape(p, r), program: r.program, pins: all4.map((x) => ({ key: x.key, prop: x.prop, asked: x.value, value: u(look4(r.program, x)), held: x.held })) };
  const extra2 = { ...conflicts.length && { conflicts }, ...nearest && { nearest } };
  if (soft.length) {
    const b = soft[0], i2 = Math.max(b.vars.findIndex((v2, i3) => v2.scene || v2.fixed && v2.leaf.v * b.x[i3] < 0 || v2.lit.works || v2.lit.soft), 0), v = b.vars[i2], c = b.edits[i2];
    const why2 = b.wild ? "and by so much that it is hardly what is meant" : v.scene ? "and that would also move things that stand still" : v.fixed && v.leaf.v * b.x[i2] < 0 ? `making it ${b.x[i2]}, the other side of 0` : "which is part of how the answer is worked out";
    return no({ kind: "formula", reason: `All that Backwrite found for this is to change ${c.lit.label ? snippet(c.lit.label) : c.lit.raw} on line ${line(p.source, c.start)}${b.edits.length > 1 ? " together with another number" : ""}, ${why2}.`, choices: soft.slice(0, MANY3).map((x) => shape(p, x)), ...extra2 });
  }
  if (torn) return no({ kind: "conflict", reason: "Two of these come from the same words in your code, and can't read differently.", ...extra2 });
  const words4 = most2 === 1 ? `no ${open2}number` : `no set of up to ${["", "one", "two", "three"][most2] ?? most2} ${open2}numbers`, time2 = late2 ? " in the time it had" : "";
  if (conflicts.length) return no({ kind: "conflict", reason: `Backwrite found ${words4} that does all of this at once${time2}. ${conflicts.length === 1 ? "Without one of the pins it works." : `It works without any one of ${conflicts.length} pins.`}`, ...extra2 });
  return no({ kind: late2 ? "slow" : "none", reason: `Backwrite found ${words4} in your code that does this${time2}.`, ...extra2 });
}

// src/film.js
var traced = new Function("f", `return function (...a) {${MARK} return f.apply(this, a) }`);
var add = (a, b) => a === 0 ? b : b === 0 ? a : op("+", a, b);
var mul = (a, b) => a === 1 ? b : b === 1 ? a : a === 0 || b === 0 ? 0 : op("*", a, b);
var number5 = (x) => typeof x === "number" ? x : num(x) instanceof N ? num(x) : Number(u(x));
var ONE = [1, 0, 0, 1, 0, 0];
var times = (m, n) => m === ONE ? n : [add(mul(m[0], n[0]), mul(m[2], n[1])), add(mul(m[1], n[0]), mul(m[3], n[1])), add(mul(m[0], n[2]), mul(m[2], n[3])), add(mul(m[1], n[2]), mul(m[3], n[3])), add(add(mul(m[0], n[4]), mul(m[2], n[5])), m[4]), add(add(mul(m[1], n[4]), mul(m[3], n[5])), m[5])];
var put3 = (m, x, y) => m === ONE ? [x, y] : [add(add(mul(m[0], x), mul(m[2], y)), m[4]), add(add(mul(m[1], x), mul(m[3], y)), m[5])];
var PATH = { moveTo: 1, lineTo: 1, arc: 1, ellipse: 1, rect: 1, roundRect: 1, bezierCurveTo: 1, quadraticCurveTo: 1, arcTo: 1, closePath: 0 };
var STYLE = { fillStyle: "#000000", strokeStyle: "#000000", lineWidth: 1, font: "10px sans-serif", textAlign: "start", textBaseline: "alphabetic", globalAlpha: 1, lineCap: "butt", lineJoin: "miter", miterLimit: 10, lineDashOffset: 0, shadowBlur: 0, shadowColor: "rgba(0, 0, 0, 0)", shadowOffsetX: 0, shadowOffsetY: 0, globalCompositeOperation: "source-over", filter: "none", imageSmoothingEnabled: true, direction: "inherit", letterSpacing: "0px" };
var Shape = class {
  constructor(o) {
    Object.assign(this, o);
  }
  /** Points that can be taken hold of: [x, y] pairs of traced numbers. */
  get points() {
    if (this.spots) return this.spots;
    if (this.kind === "rect" || this.kind === "text") {
      const [x, y] = this.kind === "rect" ? this.args : this.args.slice(1);
      return this.spots = [put3(this.m, number5(x), number5(y))];
    }
    const out = [];
    for (const [k, a, m] of this.path) {
      if (k === "arcTo") out.push(put3(m, number5(a[0]), number5(a[1])));
      else if (k !== "closePath" && k !== "svg") {
        const at3 = k === "bezierCurveTo" ? 4 : k === "quadraticCurveTo" ? 2 : 0;
        out.push(put3(m, number5(a[at3]), number5(a[at3 + 1])));
      }
    }
    return this.spots = out;
  }
  /** A round thing or a box is held by its middle or corner, and not by the `moveTo` in front of it. */
  get main() {
    if (this.kind !== "path") return 0;
    let i2 = 0;
    for (const [k] of this.path) {
      if (k === "svg" || k === "closePath") continue;
      if (/^(arc|ellipse|rect|roundRect)$/.test(k)) return i2;
      i2++;
    }
    return 0;
  }
  /** x and y, x2 and y2 for another point of a path, r (the radius), w, h and text. */
  part(name) {
    if (name === "text") return this.kind === "text" ? this.args[0] : void 0;
    const at3 = /^([xy])(\d*)$/.exec(name);
    if (at3) return this.points[at3[2] === "" ? this.main : +at3[2]]?.[at3[1] === "x" ? 0 : 1];
    const box2 = this.kind === "rect" ? this.args : this.path?.find((p) => /^(rect|roundRect)$/.test(p[0]))?.[1], round = this.path?.find((p) => /^(arc|ellipse)$/.test(p[0]))?.[1];
    return name === "w" && box2 ? number5(box2[2]) : name === "h" && box2 ? number5(box2[3]) : name === "r" && round ? number5(round[2]) : void 0;
  }
  get value() {
    return this.kind;
  }
};
var Path = class _Path {
  constructor(from2) {
    this.ops = from2 instanceof _Path ? [...from2.ops] : from2 === void 0 ? [] : [["svg", [String(u(from2))], ONE]];
  }
};
for (const k of Object.keys(PATH)) Path.prototype[k] = traced(function(...a) {
  this.ops.push([k, a, ONE]);
});
Path.prototype.addPath = traced(function(p) {
  this.ops.push(...p.ops);
});
var Context = class {
  constructor(stage2, canvas, seen2) {
    this.canvas = canvas;
    Object.defineProperty(this, "$", { value: { stage: stage2, seen: seen2, m: ONE, style: { ...STYLE }, dash: [], clips: [], path: [], stack: [], shared: false } });
  }
};
var CP = Context.prototype;
var way = (k, f) => {
  Object.defineProperty(CP, k, { value: traced(f), writable: true, configurable: true });
};
for (const k of Object.keys(STYLE)) Object.defineProperty(CP, k, { get() {
  return this.$.style[k];
}, set(v) {
  const s = this.$;
  if (s.shared) {
    s.style = { ...s.style };
    s.shared = false;
  }
  s.style[k] = v;
} });
for (const k of Object.keys(PATH)) way(k, function(...a) {
  const s = this.$;
  if (!a.every((x) => Number.isFinite(Number(u(x))) || typeof u(x) !== "number")) return;
  s.path.push([k, a, s.m]);
});
var paints = (kind, paint2) => function(...a) {
  const s = this.$;
  let path;
  if (kind === "path") {
    const own8 = a[0] instanceof Path ? a.shift() : null;
    path = own8 ? own8.ops.map(([k, b, m]) => [k, b, m === ONE ? s.m : times(s.m, m)]) : s.path;
    if (!path.length) return;
  }
  s.shared = true;
  s.stage.draw({ kind, paint: paint2, args: a, path: path && [...path], m: s.m, style: s.style, dash: s.dash, clips: s.clips }, s.seen);
};
way("beginPath", function() {
  this.$.path = [];
});
way("fill", paints("path", "fill"));
way("stroke", paints("path", "stroke"));
way("fillRect", paints("rect", "fill"));
way("strokeRect", paints("rect", "stroke"));
way("clearRect", paints("rect", "clear"));
way("fillText", paints("text", "fill"));
way("strokeText", paints("text", "stroke"));
way("save", function() {
  const s = this.$;
  s.shared = true;
  s.stack.push([s.m, s.style, s.dash, s.clips]);
});
way("restore", function() {
  const s = this.$, was = s.stack.pop();
  if (was) {
    [s.m, s.style, s.dash, s.clips] = was;
    s.shared = true;
  }
});
way("translate", function(x, y) {
  this.$.m = times(this.$.m, [1, 0, 0, 1, number5(x), number5(y)]);
});
way("scale", function(x, y) {
  this.$.m = times(this.$.m, [number5(x), 0, 0, number5(y), 0, 0]);
});
way("rotate", function(r) {
  r = number5(r);
  this.$.m = times(this.$.m, [op("cos", r), op("sin", r), op("neg", op("sin", r)), op("cos", r), 0, 0]);
});
way("transform", function(...m) {
  this.$.m = times(this.$.m, m.map(number5));
});
way("setTransform", function(...m) {
  this.$.m = m.length === 6 ? m.map(number5) : ONE;
});
way("resetTransform", function() {
  this.$.m = ONE;
});
way("getTransform", function() {
  const [a, b, c, d, e, f] = this.$.m.map(u);
  return { a, b, c, d, e, f };
});
way("setLineDash", function(l) {
  this.$.dash = Array.from(l, (x) => u(x));
});
way("getLineDash", function() {
  return [...this.$.dash];
});
way("clip", function(p) {
  const s = this.$;
  s.clips = [...s.clips, p instanceof Path ? p.ops : [...s.path]];
});
var gradient = (kind) => function(...a) {
  return { kind, args: a, stops: [], addColorStop: traced(function(at3, c) {
    this.stops.push([at3, c]);
  }) };
};
way("createLinearGradient", gradient("linear"));
way("createRadialGradient", gradient("radial"));
way("createConicGradient", gradient("conic"));
way("createPattern", () => null);
way("drawImage", () => {
});
way("putImageData", () => {
});
way("getImageData", (x, y, w, h) => ({ width: u(w), height: u(h), data: new Uint8ClampedArray(4 * u(w) * u(h)) }));
way("createImageData", (w, h) => ({ width: u(w), height: u(h), data: new Uint8ClampedArray(4 * u(w) * u(h)) }));
way("isPointInPath", () => false);
way("isPointInStroke", () => false);
var ruler;
way("measureText", function(t) {
  const font = String(u(this.$.style.font)), text = String(u(t)), size2 = parseFloat(font.match(/([\d.]+)px/)?.[1] ?? 10);
  if (ruler === void 0) try {
    ruler = new OffscreenCanvas(1, 1).getContext("2d");
  } catch {
    ruler = null;
  }
  if (ruler) ruler.font = font;
  return { width: ruler ? ruler.measureText(text).width : text.length * size2 * 0.55, actualBoundingBoxAscent: size2 * 0.75, actualBoundingBoxDescent: size2 * 0.2 };
});
var Stage = class {
  constructor({ width = 600, height = 400, frames = 240, keep }) {
    this.width = width;
    this.height = height;
    this.most = frames;
    this.shapes = [];
    this.starts = [0];
    this.frame = 0;
    this.time = 0;
    this.ended = false;
    this.a = 2166136261;
    this.b = 16777619;
    this.keep = keep;
    const jobs = [], stage2 = this;
    let id3 = 0;
    this.jobs = jobs;
    const later = (f, ms, every, args) => {
      if (typeof f === "function") jobs.push({ id: ++id3, f, due: stage2.time + Math.max(Number(u(ms)) || 0, every === void 0 ? 0 : 1), every, args, turn: id3 });
      return id3;
    };
    const drop2 = traced((i2) => {
      const at3 = jobs.findIndex((j) => j.id === u(i2));
      if (at3 >= 0) jobs.splice(at3, 1);
    });
    const nothing = traced(() => {
    }), noList = { add: nothing, remove: nothing, toggle: nothing, contains: traced(() => false) };
    const made3 = /* @__PURE__ */ new Map();
    let first = null;
    const element = (name) => {
      if (made3.has(name)) return made3.get(name);
      let w = width, h = height, ctx = null;
      const el = {
        id: name,
        style: {},
        dataset: {},
        classList: noList,
        textContent: "",
        innerHTML: "",
        value: "",
        children: [],
        get width() {
          return w;
        },
        set width(v) {
          w = v;
          again2();
        },
        get height() {
          return h;
        },
        set height(v) {
          h = v;
          again2();
        },
        get clientWidth() {
          return u(w);
        },
        get clientHeight() {
          return u(h);
        },
        get offsetWidth() {
          return u(w);
        },
        get offsetHeight() {
          return u(h);
        },
        getContext: traced((kind) => {
          if (u(kind) !== "2d") return null;
          first ||= el;
          if (!ctx) {
            ctx = new Context(stage2, el, el === first);
            if (el === first) stage2.canvas = el;
          }
          return ctx;
        }),
        getBoundingClientRect: traced(() => ({ left: 0, top: 0, x: 0, y: 0, width: u(w), height: u(h), right: u(w), bottom: u(h) })),
        addEventListener: nothing,
        removeEventListener: nothing,
        setAttribute: traced((k, v) => {
          if (/^(width|height)$/.test(u(k))) el[u(k)] = number5(v);
        }),
        append: nothing,
        appendChild: traced((x) => x),
        remove: nothing,
        focus: nothing,
        prepend: nothing,
        setPointerCapture: nothing,
        querySelector: traced((s) => element(String(u(s))))
      };
      const again2 = () => {
        if (ctx) {
          Object.assign(ctx.$, { m: ONE, style: { ...STYLE }, dash: [], clips: [], path: [], stack: [], shared: false });
          if (el === first) stage2.draw({ kind: "rect", paint: "clear", args: [0, 0, 1e9, 1e9], m: ONE, style: STYLE, dash: [], clips: [] }, true);
        }
      };
      made3.set(name, el);
      return el;
    };
    const plain2 = (s) => String(u(s)).replace(/^#/, ""), find2 = traced((s) => element(plain2(s)));
    let n = 0;
    const document = { getElementById: find2, querySelector: find2, querySelectorAll: traced((s) => [element(plain2(s))]), getElementsByTagName: traced((s) => [element(plain2(s))]), createElement: traced((s) => element(u(s) + " " + ++n)), addEventListener: nothing, removeEventListener: nothing, body: element("body"), documentElement: element("html"), hidden: false, visibilityState: "visible" };
    const names5 = {
      document,
      performance: { now: traced(() => stage2.time) },
      Path2D: Path,
      devicePixelRatio: 1,
      innerWidth: width,
      innerHeight: height,
      requestAnimationFrame: traced((f) => {
        if (typeof f !== "function") return 0;
        jobs.push({ id: ++id3, f, frame: true, due: 0, turn: id3 });
        return id3;
      }),
      cancelAnimationFrame: drop2,
      setTimeout: traced((f, ms, ...a) => later(f, ms, void 0, a)),
      clearTimeout: drop2,
      setInterval: traced((f, ms, ...a) => later(f, ms, Math.max(Number(u(ms)) || 0, 1), a)),
      clearInterval: drop2,
      addEventListener: nothing,
      removeEventListener: nothing,
      onload: null,
      onresize: null,
      // The usual page of such a program holds one canvas, and an id is a name of its own there.
      canvas: element("canvas")
    };
    this.names = { ...names5, window: { ...names5 } };
    delete this.names.onload;
    delete this.names.onresize;
  }
  draw(o, seen2) {
    if (!seen2) return;
    if (this.shapes.length >= 2e5) throw new Error("Stopped: this draws more than 200,000 shapes.");
    this.note(o);
    if (this.keep !== void 0 && this.frame !== this.keep) {
      this.shapes.length++;
      return;
    }
    const s = new Shape(o);
    s.frame = this.frame;
    s.key = this.frame + "." + (this.shapes.length - this.starts[this.frame]);
    this.shapes.push(s);
  }
  // ---- a running sum of all that is drawn, to compare two runs ----
  mix(x) {
    x |= 0;
    this.a = Math.imul(this.a ^ x, 16777619);
    this.b = Math.imul(this.b ^ (x >>> 7 | x << 25), 1540483477) + 40503 | 0;
  }
  say(v) {
    v = u(v);
    if (typeof v === "number") {
      F[0] = v;
      this.mix(I[0]);
      this.mix(I[1]);
    } else if (v && v.stops) {
      this.say(v.kind);
      v.args.forEach((x) => this.say(x));
      v.stops.flat().forEach((x) => this.say(x));
    } else {
      v = String(v);
      let h = WORDS2.get(v);
      if (h === void 0) {
        h = v.length;
        for (let i2 = 0; i2 < v.length; i2++) h = Math.imul(h ^ v.charCodeAt(i2), 16777619) + i2 | 0;
        if (WORDS2.size > 5e3) WORDS2.clear();
        WORDS2.set(v, h);
      }
      this.mix(h);
    }
  }
  note(o) {
    if (this.keep !== void 0) return;
    this.mix(this.frame);
    this.say(o.kind);
    this.say(o.paint);
    for (const x of o.args) this.say(x);
    if (o.m !== ONE) for (const x of o.m) this.say(x);
    if (o.path) for (const [k, a, m] of o.path) {
      this.say(k);
      for (const x of a) this.say(x);
      if (m !== ONE) for (const x of m) this.say(x);
    }
    if (o.style !== this.told) {
      this.told = o.style;
      for (const k in o.style) this.say(o.style[k]);
    }
    for (const x of o.dash) this.say(x);
    this.mix(o.clips.length);
    for (const c of o.clips) for (const [, a] of c) for (const x of a) this.say(x);
  }
  sum() {
    return `${this.shapes.length} shapes in ${this.frame} frames, ${this.a >>> 0}.${this.b >>> 0}`;
  }
  /** From one frame to the next, sixty a second, until nothing is waiting. */
  run(until2 = this.most) {
    if (typeof this.names.window.onload === "function") {
      const f = this.names.window.onload;
      this.names.window.onload = null;
      f({ type: "load" });
    }
    while (this.frame < until2 && this.jobs.length) {
      const t = (this.frame + 1) * 1e3 / 60, waiting = this.jobs.filter((j) => j.frame);
      this.frame++;
      this.starts[this.frame] = this.shapes.length;
      for (let left2 = 1e4; left2--; ) {
        let j = null;
        for (const x of this.jobs) if (!x.frame && x.due <= t && (!j || x.due < j.due || x.due === j.due && x.turn < j.turn)) j = x;
        if (!j) break;
        this.time = Math.max(this.time, j.due);
        if (j.every === void 0) this.jobs.splice(this.jobs.indexOf(j), 1);
        else j.due += j.every;
        j.f(...j.args);
      }
      this.time = t;
      for (const j of waiting) {
        const at3 = this.jobs.indexOf(j);
        if (at3 >= 0) {
          this.jobs.splice(at3, 1);
          j.f(t);
        }
      }
    }
    this.ended = !this.jobs.length;
  }
  get frames() {
    return this.frame + 1;
  }
  get(key) {
    const [f, i2] = String(key).split("."), at3 = this.starts[f];
    return at3 === void 0 || at3 + +i2 >= (this.starts[+f + 1] ?? this.shapes.length) ? void 0 : this.shapes[at3 + +i2];
  }
  of(frame) {
    return this.shapes.slice(this.starts[frame], this.starts[frame + 1] ?? this.shapes.length);
  }
  /** What can be seen when this frame has been drawn: everything since the canvas was last wiped. */
  seen(frame) {
    const end = this.starts[frame + 1] ?? this.shapes.length;
    let from2 = 0;
    for (let i2 = end - 1; i2 >= 0; i2--) if (this.wipes(this.shapes[i2])) {
      from2 = i2;
      break;
    }
    return this.shapes.slice(from2, end);
  }
  wipes(s) {
    if (s.kind !== "rect" || s.paint === "stroke" || s.clips.length || s.paint === "fill" && (u(s.style.globalAlpha) !== 1 || typeof u(s.style.fillStyle) !== "string" || /rgba|hsla|\/|^#(.{4}|.{8})$|transparent/.test(u(s.style.fillStyle)))) return false;
    const [x, y, w, h] = s.args.map((v) => Number(u(v))), a = put3(s.m.map(u), x, y).map(u), b = put3(s.m.map(u), x + w, y + h).map(u);
    return Math.min(a[0], b[0]) <= 0 && Math.min(a[1], b[1]) <= 0 && Math.max(a[0], b[0]) >= u(this.canvas.width) && Math.max(a[1], b[1]) >= u(this.canvas.height);
  }
};
var WORDS2 = /* @__PURE__ */ new Map();
var F = new Float64Array(1);
var I = new Int32Array(F.buffer);
var flatten = (l) => l.map((x) => u(x));
var still = (s) => ({ key: s.key, frame: s.frame, kind: s.kind, paint: s.paint, args: flatten(s.args), m: s.m === ONE ? null : flatten(s.m), dash: s.dash, style: s.plain ||= Object.fromEntries(Object.entries(s.style).filter(([k, v]) => v !== STYLE[k]).map(([k, v]) => [k, colour(v)])), clips: s.clips.map(bare2), ...s.path && { path: bare2(s.path) }, points: s.points.map(flatten), main: s.main });
var bare2 = (p) => p.map(([k, a, m]) => [k, flatten(a), m === ONE ? null : flatten(m)]);
var colour = (v) => v && v.stops ? { kind: v.kind, args: flatten(v.args), stops: v.stops.map(flatten) } : u(v);
function paint(ctx, shapes, base = [1, 0, 0, 1, 0, 0], change2) {
  const to = (m) => {
    ctx.setTransform(...base);
    if (m) ctx.transform(...m);
  };
  const trace2 = (p) => {
    let own8 = null;
    ctx.beginPath();
    for (const [k, a, m] of p) {
      to(m);
      if (k === "svg") own8 = new Path2D(a[0]);
      else ctx[k]?.(...a);
    }
    return own8;
  };
  const ink = (v) => {
    if (!v?.stops) return v;
    const g = ctx[{ linear: "createLinearGradient", radial: "createRadialGradient", conic: "createConicGradient" }[v.kind]](...v.args);
    for (const s of v.stops) g.addColorStop(...s);
    return g;
  };
  for (const s of shapes) {
    ctx.save();
    for (const c of s.clips) {
      const own8 = trace2(c);
      own8 ? ctx.clip(own8) : ctx.clip();
    }
    to(s.m);
    for (const k in s.style) ctx[k] = ink(s.style[k]);
    if (s.dash.length) ctx.setLineDash(s.dash);
    change2?.(ctx, s);
    try {
      if (s.kind === "path") {
        const own8 = trace2(s.path);
        to(s.m);
        own8 ? ctx[s.paint](own8) : ctx[s.paint](...s.args.filter((a) => typeof a === "string"));
      } else ctx[s.paint + (s.kind === "rect" ? "Rect" : "Text")](...s.args);
    } catch {
    }
    ctx.restore();
  }
}
function film(source2, { width, height, frames, ...opts } = {}) {
  let now2 = null;
  const size2 = { width, height, frames }, fresh = (more3) => now2 = new Stage({ ...size2, ...more3 });
  return run(source2, {
    ...opts,
    film: size2,
    get globals() {
      return { ...opts.globals, ...fresh().names };
    },
    plainGlobals() {
      const s = fresh();
      return { ...opts.globals, ...s.names, __play: () => s.run(), __html: () => s.sum() };
    },
    play(p) {
      p.film = now2;
      now2.run();
    },
    html: () => now2.sum(),
    time: { now: () => now2?.time ?? 0 },
    probe
  });
}
function probe(p, lits) {
  const { film: size2, globals: given3, probe: _, ...rest2 } = p.opts;
  if (!size2 || /\b(random|Date|eval|Function)\b/.test(p.source)) return null;
  const cuts3 = lits.map((l, i2) => [l.start, l.end, `(__p[${i2}])`]);
  (function walk3(n) {
    if (/^(For|While|DoWhile)/.test(n.type)) {
      const b = n.body;
      if (b.type === "BlockStatement") cuts3.push([b.start + 1, b.start + 1, "__p.t();"]);
      else cuts3.push([b.start, b.start, "{__p.t();"], [b.end, b.end, "}"]);
    }
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(p.ast);
  let src = p.source.replace(/^#!/, "//");
  for (const [s, e, t] of cuts3.sort((a, b) => b[0] - a[0] || b[1] - a[1])) src = src.slice(0, s) + t + src.slice(e);
  const names5 = Object.keys(new Stage(size2).names), most2 = Math.max(1e5, p.phase.ticks * 20), quiet = { log() {
  }, info() {
  }, warn() {
  }, error() {
  }, debug() {
  } };
  let f;
  try {
    f = new Function(...names5, "console", "__p", "return (function () {" + src + "\n}).call(this)");
  } catch {
    return null;
  }
  return (values, frame) => {
    const s = new Stage({ ...size2, keep: frame }), v = [...values];
    let n = 0;
    v.t = () => {
      if (++n > most2) throw new Error("too long");
    };
    try {
      f.call(void 0, ...names5.map((k) => s.names[k]), quiet, v);
      s.run(frame);
      return s;
    } catch {
      return null;
    }
  };
}

// src/xraynotes.js
var TOTAL = /\b(total|totals|sum|overall|altogether|in all|together|gesamt|summe|totaal|somme)\b/i;
var PART = /\b(sub-?total|running|target|goal|budget|limit|max|last|previous|expected|planned|per|of)\b/i;
var MEAN = /\b(average|avg|mean)\b/i;
var CHANGE = /\b(growth|change|increase|decrease|difference|grew|up|down)\b/i;
var INPUT = /\b(target|goal|budget|plan(ned)?|limit|price|tax|vat|year|since|founded|version|capacity|max(imum)?|min(imum)?|quota|deadline|copyright|phone|page|step|id|no)\b/i;
var box = (x) => !x.el ? null : x.el.nodeType === 1 ? x.el : x.el.parentNode;
var words3 = (t) => t.replace(/[\d.,%$€£¥+−-]+/g, " ").replace(/\s+/g, " ").trim();
var unit2 = (x) => {
  const b = x.text.slice(0, x.at).match(/([$€£¥])\s*[-+−]?$/), a = x.text.slice(x.at + x.shows.length).match(/^\s*([%$€£¥]|[kKmMbB]\b)/);
  return (b?.[1] || "") + (a?.[1] || "");
};
var cls = (e) => e.localName + [...e.classList].sort().map((c) => "." + c).join("");
function labelOf(x) {
  const own8 = words3(x.text), e = box(x);
  if (!e) return own8;
  const cell = e.closest("td,th");
  if (cell) {
    const row = cell.parentNode, table2 = cell.closest("table"), head = table2?.querySelector("tr");
    return [own8, words3(row.cells[0]?.textContent || ""), head !== row ? "| " + words3(head?.cells[cell.cellIndex]?.textContent || "") : ""].filter(Boolean).join(" ");
  }
  let t = own8;
  for (let n = e, i2 = 0; n && i2 < 3 && n.localName !== "body"; i2++, n = n.parentNode) {
    const s = words3(n.textContent || "");
    if (s.length > 60) break;
    if (s && s !== own8) {
      t = s;
      break;
    }
    const before2 = n.previousElementSibling, b = before2 && words3(before2.textContent);
    if (b && b.length < 40 && !/\d/.test(before2.textContent)) {
      t = b + " " + own8;
      break;
    }
  }
  return t.trim();
}
function groupOf(x) {
  const e = box(x);
  if (!e) return x.o?.kind === "log" ? `log ${x.site} ${x.nth} ${x.o.order === void 0 ? "" : ""}${words3(x.text).split(" ").length}` : null;
  const cell = e.closest("td,th");
  if (cell) {
    const table2 = cell.closest("table");
    return `table ${id2(table2)} ${cell.parentNode.cells.length - cell.cellIndex} ${x.nth}`;
  }
  const way2 = [];
  for (let n = e, i2 = 0; n && n.localName !== "body" && i2 < 3; i2++, n = n.parentNode) way2.push(cls(n).replace(/\.(up|down|good|bad|pos\w*|neg\w*|active|total)\b/g, ""));
  return way2.join("<") + " " + x.nth;
}
var ids = /* @__PURE__ */ new WeakMap();
var next2 = 0;
var id2 = (o) => {
  if (!ids.has(o)) ids.set(o, ++next2);
  return ids.get(o);
};
var digits5 = (s) => (s.split(".")[1] || "").length;
var show2 = (v, like3) => {
  const d = digits5(like3);
  return v.toLocaleString("en-US", { useGrouping: /,/.test(like3), minimumFractionDigits: d, maximumFractionDigits: Math.max(d, Number.isInteger(v) ? d : 2) });
};
function notes(items, p) {
  const out = /* @__PURE__ */ new Map(), add2 = (x, n) => {
    if (!out.has(x)) out.set(x, []);
    out.get(x).push(n);
  };
  const live4 = items.filter((x) => Number.isFinite(x.value)), groups = /* @__PURE__ */ new Map();
  for (const x of live4) {
    x.label = labelOf(x);
    x.unit = unit2(x);
    const g = groupOf(x);
    x.group = g;
    if (g) groups.set(g, [...groups.get(g) || [], x]);
  }
  const made3 = (x) => /^(calculated|counted|mixed)$/.test(x.kind);
  const feeds = new Set(live4.filter(made3).flatMap((x) => x.ids || [])), input = (x) => x.ids.some((i2) => feeds.has(i2)), refs = (list3) => list3.map((x) => ({ key: x.key, nth: x.nth, shows: x.shows }));
  for (const x of live4) {
    if (x.kind !== "typed") continue;
    const other = (x.checks || []).find((c) => c.else?.kind === "calculated" && c.else.value !== 0);
    if (other && x.value !== 0 && !(/[<>]/.test(other.text) && new RegExp(`(?<![\\d.])${x.value}(?![\\d.])`).test(other.text))) add2(x, { kind: "instead", line: other.line, says: `Without the check on line ${other.line} the code would calculate ${other.else.shows} here.` });
    const data2 = !other && (x.checks || []).find((c) => c.else?.kind === "typed" && /\]/.test(c.else.label || "") && /===?/.test(c.text) && !/\]/.test(x.from[0]?.label || ""));
    if (data2) add2(x, { kind: "instead", line: data2.line, says: `Without the check on line ${data2.line} the code would show ${data2.else.shows}, from \`${data2.else.label}\`.` });
    if (x.limit && ![0, 1, 100].includes(x.value) && Number.isFinite(x.limit.value)) add2(x, { kind: "limit", line: x.limit.line, says: `The calculation gives ${show2(x.limit.value, x.shows)}. A typed-in limit shows ${x.shows} instead.` });
    if (x.dropped) add2(x, { kind: "constant", says: "It is written as a calculation, but the data in it has no effect." });
    else if ((x.constant || x.split) && x.value !== 0 && !/^0\d/.test(x.shows) && !/π|constant|[a-z]\(/.test(x.is || "")) add2(x, { kind: "constant", says: x.split ? "It is put together from typed-in pieces." : "It is written as a calculation, but only of typed-in numbers." });
    else if (x.alone) add2(x, { kind: "constant", says: "It is written as a sum, but there is only one number in it." });
  }
  for (const g of groups.values()) {
    const lone = g.filter((x) => x.kind === "typed" && !x.limit && Math.abs(x.value) > 1 && !input(x) && !INPUT.test(x.label)), like3 = (x) => !words3(x.text) || g.every((y) => words3(y.text) === words3(x.text)), rest2 = g.filter(made3);
    if (lone.length === 1 && like3(lone[0]) && rest2.length >= 2 && g.filter((x) => x.kind === "typed").length <= rest2.length) add2(lone[0], { kind: "odd", with: refs(rest2), says: `The ${rest2.length === 2 ? "two" : rest2.length} other numbers made to look like this one are ${rest2.some((y) => y.kind === "counted") ? "calculated or counted" : "calculated"}. This one is typed in.` });
  }
  for (const x of live4) {
    if (x.kind !== "typed" || x.limit) continue;
    const l = x.label.split("|")[0], total = TOTAL.test(l) && !PART.test(l.replace(/\b(out )?of (all|the)\b/i, "")), mean = MEAN.test(l), change2 = CHANGE.test(l) && /%/.test(x.unit);
    if (total || mean) {
      const table2 = /^table/.test(x.group || ""), all4 = [...groups].filter(([k, g2]) => (!table2 || k === x.group) && (table2 || !g2.includes(x))).map(([, g2]) => g2.filter((y) => y !== x && !TOTAL.test(y.label.split("|")[0]) && !MEAN.test(y.label.split("|")[0]) && (y.unit === x.unit || !/[kmb]$/i.test(x.unit + y.unit) && (!y.unit || !x.unit && !/%/.test(y.unit))))).filter((g2) => g2.length > 1);
      const want = (g2) => {
        const s = g2.reduce((a, y) => a + y.value, 0);
        return mean ? s / g2.length : s;
      }, slack = (g2) => (mean ? 1 : g2.length) * 0.5 * 10 ** -Math.min(...g2.map((y) => digits5(y.shows))) + 0.5 * 10 ** -digits5(x.shows) + 1e-9;
      const fits = all4.find((g2) => Math.abs(want(g2) - x.value) <= (g2.some((y) => digits5(y.shows)) || mean ? slack(g2) : 1e-9));
      if (fits) {
        x.agrees = true;
        continue;
      }
      if (all4.length !== 1) continue;
      const g = all4[0], v = want(g), beside3 = table2 ? [] : live4.filter((y) => y !== x && !g.includes(y) && y.unit === x.unit && !TOTAL.test(y.label)).slice(0, 6);
      const under = table2 ? [] : beside3, sums = under.reduce((l2, y) => l2.flatMap((s) => [s, s + y.value, s - y.value]), [v]);
      if (sums.some((s) => Math.abs(s - x.value) <= 0.011)) continue;
      if (v <= 0 || x.value > v * 1.5 || x.value < v / 1.5) continue;
      add2(x, { kind: "disagrees", with: refs(g), should: v, says: mean ? `The ${g.length} numbers shown average ${show2(v, x.shows)}. This says ${x.shows}.` : `The ${g.length} numbers ${table2 ? "above it" : "shown"} add up to ${show2(v, x.shows)}. This says ${x.shows}.` });
    } else if (change2) {
      const two2 = [...groups.values()].map((g) => g.filter((y) => y !== x && !/%/.test(y.unit))).filter((g) => g.length > 1);
      if (two2.length !== 1 || two2[0].length !== 2) continue;
      const [a, b] = two2[0];
      if (!a.value || !b.value) continue;
      const ways = [(b.value - a.value) / a.value, (a.value - b.value) / b.value].map((v) => Math.abs(v * 100)), near2 = 0.5 * 10 ** -digits5(x.shows) + 0.06;
      if (!ways.some((w) => Math.abs(w - x.value) <= near2)) add2(x, { kind: "disagrees", with: refs([a, b]), should: (b.value - a.value) / a.value * 100, says: `From ${a.shows} to ${b.shows} is a change of ${show2((b.value - a.value) / a.value * 100, x.shows)}%. This says ${x.shows}%.` });
    }
  }
  const lists = /* @__PURE__ */ new Map();
  (function walk3(n) {
    if (n.type === "VariableDeclarator" && n.init?.type === "ArrayExpression" && n.id.type === "Identifier") lists.set(n.id.name.toLowerCase(), { n: n.init.elements.length, name: n.id.name, spread: n.init.elements.some((e) => e?.type === "SpreadElement"), start: n.init.start, end: n.init.end });
    for (const k in n) {
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") walk3(c);
    }
  })(p.ast);
  for (const x of live4) if (x.kind === "typed" && Number.isInteger(x.value) && !x.unit) {
    const noun = x.text.slice(x.at + x.shows.length).match(/^\s+(\p{L}+)/u)?.[1]?.toLowerCase(), list3 = noun && lists.get(noun);
    if (list3 && !list3.spread && list3.n > 1 && list3.n !== x.value && x.value <= 3 * list3.n && x.value > list3.n && [...p.outputs.values()].some((o) => o.node && [...allLits(o.node)].some((i2) => p.lits[i2].start > list3.start && p.lits[i2].end < list3.end))) add2(x, { kind: "disagrees", should: list3.n, says: `The list \`${list3.name}\` has ${list3.n}. This says ${x.shows}.` });
  }
  const said = /* @__PURE__ */ new Map();
  for (const x of live4) {
    const k = x.label.toLowerCase();
    if (k.length > 3 && (TOTAL.test(k) || MEAN.test(k) || CHANGE.test(k))) said.set(k, [...said.get(k) || [], x]);
  }
  for (const g of said.values()) for (const x of g) if (x.kind === "typed") {
    const y = !input(x) && g.find((y2) => y2.kind === "calculated" && y2.unit === x.unit && y2.site !== x.site && y2.value !== x.value);
    if (y && !out.get(x)?.some((n) => n.kind === "disagrees")) add2(x, { kind: "twice", with: refs([y]), says: `Elsewhere \u201C${x.label}\u201D is calculated, and says ${y.shows}.` });
  }
  return out;
}

// src/xraytrail.js
var and2 = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
var some = (l, most2 = 4) => l.length > most2 ? and2([...l.slice(0, most2 - 1), `${l.length - most2 + 1} more`]) : and2(l);
var lineOf = (source2, at3) => {
  let n = 1;
  for (let i2 = source2.indexOf("\n"); i2 >= 0 && i2 < at3; i2 = source2.indexOf("\n", i2 + 1)) n++;
  return n;
};
var lines = (list3) => {
  const l = [...new Set(list3)].sort((a, b) => a - b), out = [];
  for (const x of l) {
    const r = out[out.length - 1];
    if (r && r[1] === x - 1) r[1] = x;
    else out.push([x, x]);
  }
  return (l.length > 1 ? "lines " : "line ") + some(out.map(([a, b]) => a === b ? String(a) : `${a}\u2013${b}`), 5);
};
var DISPLAY = /^(round|floor|ceil|trunc|fround|BigInt|Number)$/;
var isPow = (v) => v !== 0 && Number.isFinite(v) && Math.abs(Math.log10(Math.abs(v)) % 1) < 1e-12;
var works2 = (lit) => /^(formula|loop)$/.test(lit.role) || lit.role === "seed" && Math.abs(lit.value) <= 1 || !!lit.nil;
function piece(p, a, b) {
  for (let i2 = 0; i2 < 1e3; i2++) {
    if (p.t === "fmt") return { num: p.num };
    if (p.t === "lit") return typeof p.v === "string" ? { lit: p, a, b } : { num: p };
    if (p.t === "sub") {
      a += p.s;
      b += p.s;
      p = p.src;
      continue;
    }
    if (p.t === "case" || p.t === "key") {
      p = p.src;
      continue;
    }
    if (p.t === "pad") {
      const by = p.side === "padStart" ? p.pad.length : 0;
      a = Math.max(0, a - by);
      b = Math.min(p.src.v.length, b - by);
      if (b <= a) return null;
      p = p.src;
      continue;
    }
    if (p.t === "cat") {
      let at3 = 0, hit = null;
      for (const q of flat(p)) {
        const s = at3, e = at3 += q.v.length;
        if (e > a && s < b) {
          if (hit) return { node: p };
          hit = [q, Math.max(a - s, 0), Math.min(b, e) - s];
        }
      }
      if (!hit) return { node: p };
      [p, a, b] = hit;
      continue;
    }
    return { node: p };
  }
  return { node: p };
}
function pieces3(node, s, e) {
  if (typeof node.v !== "string") return [{ num: node }];
  const out = [], any = /\d/.test(node.v.slice(s, e));
  let at3 = 0;
  for (const p of flat(str(node))) {
    const a = at3, b = at3 += p.v.length;
    if (b <= s || a >= e) continue;
    const from2 = Math.max(s, a) - a, to = Math.min(e, b) - a;
    if (any && !/\d/.test(p.v.slice(from2, to))) continue;
    const x = piece(p, from2, to);
    const said = p.v.slice(from2, to), old = x?.num && out.find((o) => o.num === x.num);
    if (old) old.said += said;
    else if (x) out.push({ ...x, said });
  }
  return out;
}
function bare3(n, seen2, lits) {
  const start2 = (l) => l.tight || l.begins || l.nil || l.role === "seed", one2 = (x) => x.t === "k" && x.given || x.t === "lit" && typeof x.v === "number" && (x.v === 0 ? start2(lits[x.id]) : works2(lits[x.id]) && (lits[x.id].tight || !!lits[x.id].nil));
  for (let i2 = 0; i2 < 2e3; i2++) {
    if (n.t === "op" && DISPLAY.test(n.op)) {
      seen2.rounded = true;
      n = n.args[0];
      continue;
    }
    if (n.t === "parse") {
      const p = flat(n.str);
      if (p.length === 1 && p[0].t === "fmt") {
        n = p[0].num;
        continue;
      }
    }
    if (n.t === "op" && n.by === void 0 && n.args.length === 2) {
      const [a, b] = n.args;
      if (n.op === "+" && !n.args.some((x) => x.tally)) {
        const z = [a, b].findIndex((x) => one2(x) && x.v === 0);
        if (z >= 0) {
          seen2.sum = n;
          n = [a, b][1 - z];
          continue;
        }
      }
      if (n.op === "*") {
        const z = [a, b].findIndex((x) => one2(x) && x.v === 1);
        if (z >= 0) {
          n = [a, b][1 - z];
          continue;
        }
      }
      if ((n.op === "/" || n.op === "-") && one2(b) && b.v === (n.op === "/" ? 1 : 0)) {
        n = a;
        continue;
      }
      if (n.op === "/" && one2(b) && isPow(b.v) && a.t === "op" && /^(round|floor|ceil|trunc)$/.test(a.op) && a.args[0].t === "op" && a.args[0].op === "*") {
        const m = a.args[0].args, k = m.findIndex((x) => one2(x) && x.v === b.v);
        if (k >= 0) {
          seen2.rounded = true;
          n = m[1 - k];
          continue;
        }
      }
    }
    return n;
  }
  return n;
}
var isCount = (n) => n.t === "op" && n.by !== void 0 || n.t === "origin" && n.o.kind === "count";
function parts(root3, lits) {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3], r = { lits: [], texts: [], counts: [], odd: [], ops: 0 };
  while (stack.length) {
    const n = stack.pop();
    if (!(n instanceof N) || seen2.has(n)) continue;
    seen2.add(n);
    if (n.d >= LOST) {
      r.odd.push({ kind: "lost", far: true });
      continue;
    }
    if (n.t === "lit") {
      if (typeof n.v === "string") r.texts.push({ node: n, lit: lits[n.id], a: 0, b: n.v.length });
      else r.lits.push(n);
      continue;
    }
    if (isCount(n)) {
      r.counts.push(n);
      if (n.t === "op" && n.args[0].t !== "lit") stack.push(n.args[0]);
      continue;
    }
    if (n.t === "origin") {
      if (n.o.kind !== "fixed") r.odd.push(n.o);
      else r.fixed = n;
      continue;
    }
    if (n.t === "k") {
      if (!n.given && n.v !== "") r.odd.push({ kind: "lost" });
      continue;
    }
    if (n.t === "parse") {
      const x = written6(n.str);
      if (x) {
        r.texts.push({ node: n, ...x, lit: lits[x.lit.id] });
        continue;
      }
    }
    if (n.t === "op") {
      r.ops++;
      if (n.args.length === 2 && n.args.some((a) => a.tally && /^(step|given|once)$/.test(a.tally.sort))) {
        r.counts.push(n);
        r.tally = true;
      }
    }
    stack.push(...kids(n));
  }
  r.size = seen2.size;
  return r;
}
var has = (root3, f) => {
  const seen2 = /* @__PURE__ */ new Set(), stack = [root3];
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (f(n)) return true;
    stack.push(...kids(n));
  }
  return false;
};
function written6(s) {
  const x = piece(str(s), 0, s.v.length);
  return x?.lit ? x : null;
}
var SIGN2 = { "+": " + ", "-": " \u2212 ", "*": " \xD7 ", "/": " \xF7 ", "%": " mod ", "**": "^" };
var RANK2 = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "**": 3 };
var family = (lit) => lit.label ? lit.label.replace(/\[\d+\]/g, "[*]") : null;
function nameOf3(lit) {
  const l = lit.label;
  if (!l) return typeof lit.value === "number" ? String(lit.value) : null;
  const m = l.match(/([\w$]+)((?:\[\d+\])*)$/);
  if (!m) return snippet(l).replace(/`/g, "");
  return m[1] + (m[2] ? m[2] : "");
}
var tidy = (lit) => {
  const n = nameOf3(lit);
  return n && n.replace(/\[\d+\]$/, "");
};
function painter(source2, lits) {
  const shapes = /* @__PURE__ */ new Map();
  const shape2 = (n, depth2 = 0) => {
    if (shapes.has(n)) return shapes.get(n);
    let s;
    if (depth2 > 14) s = "\u2026";
    else if (n.t === "lit") s = "L" + (family(lits[n.id]) || n.id);
    else if (n.t === "parse") {
      const w = written6(n.str);
      s = w ? "P" + w.lit.id : "p" + shape2(n.str, depth2 + 1);
    } else if (isCount(n)) s = "C" + (n.o?.at?.start ?? "");
    else if (n.t === "origin") s = "O" + n.o.kind + (n.o.at?.start ?? "");
    else if (n.t === "k") s = "K" + n.v;
    else {
      const k = kids(n).map((x) => shape2(x, depth2 + 1));
      s = n.op === "+" && sumOf(n) ? "S" + sumOf(n).terms.length + "(" + shape2(sumOf(n).terms[0], depth2 + 1) + ")" : (n.op || n.t) + "(" + k.join(",") + ")";
    }
    shapes.set(n, s);
    return s;
  };
  const sums = /* @__PURE__ */ new Map();
  function sumOf(n) {
    if (n.t !== "op" || n.op !== "+" || n.by !== void 0) return null;
    if (sums.has(n)) return sums.get(n);
    sums.set(n, null);
    const terms = [], stack = [n];
    if (n.args.some((a) => a.tally && a.tally.sort !== "plus")) return null;
    while (stack.length) {
      const x = stack.pop();
      if (x.t === "op" && x.op === "+" && x.by === void 0 && !(x !== n && sums.get(x))) stack.push(x.args[1], x.args[0]);
      else if (x.v !== 0 || !(x.given || x.t === "lit" && (works2(lits[x.id]) || lits[x.id].begins))) terms.push(x);
    }
    const by = /* @__PURE__ */ new Map();
    for (const t of terms) {
      const k = shape2(t);
      by.set(k, [...by.get(k) || [], t]);
    }
    const best = [...by.values()].sort((a, b) => b.length - a.length)[0];
    const listed2 = best && (best[0].t !== "lit" || /\]|\./.test(lits[best[0].id].label || ""));
    if (best && best.length < terms.length && n.args[1].t === "op" && sumOf(n.args[1])) return null;
    const r = best && best.length > 1 && listed2 && terms.length - best.length <= 2 ? { terms: best, more: terms.filter((t) => !best.includes(t)) } : null;
    sums.set(n, r);
    return r;
  }
  const what = (o) => {
    const at3 = o.at?.of ?? null;
    return at3 ? snippet(source2.slice(...at3)).replace(/`/g, "") : null;
  };
  const count2 = (n) => {
    const w = n.o && what(n.o);
    return w ? `the number of ${n.o.letters ? "letters in " : ""}${/^[\w$.]+$/.test(w) ? w : "items"}` : "a count";
  };
  const same3 = (a, b) => a === b || a.v === b.v && shape2(a) === shape2(b);
  function say(n, outer = 0, depth2 = 0) {
    if (depth2 > 8) return "\u2026";
    if (n.t === "lit") return typeof n.v !== "number" ? "a text" : works2(lits[n.id]) || !lits[n.id].label ? String(n.v) : tidy(lits[n.id]) || String(n.v);
    if (n.t === "parse") {
      const w = written6(n.str), l = w && lits[w.lit.id];
      return l ? `a number in ${tidy(l) || "a text"}` : say(kids(n)[0], outer, depth2 + 1);
    }
    if (isCount(n)) return count2(n);
    if (n.t === "origin") return { random: "a random number", date: "the current date and time", outside: "something from outside the code", lost: "something that can't be followed", fixed: n.v === Math.PI ? "\u03C0" : "a constant", name: "a name", comparison: "a yes/no answer" }[n.o.kind] || "something";
    if (n.t === "k") return n.given ? String(n.v) : "something that can't be followed";
    if (n.t === "fmt") return say(n.num, outer, depth2);
    if (n.t !== "op") return kids(n).length === 1 ? say(kids(n)[0], outer, depth2 + 1) : "a step";
    if (DISPLAY.test(n.op)) return say(n.args[0], outer, depth2 + 1);
    const s = sumOf(n);
    if (s) {
      const t = `the sum of ${over(s.terms, depth2)}` + s.more.map((m) => ` + ${say(m, 1, depth2 + 1)}`).join("");
      return outer ? `(${t})` : t;
    }
    if (n.op === "max" || n.op === "min") {
      const f = new Set(n.args.map((a) => shape2(a))), t = f.size === 1 && n.args.length > 1 ? `the ${n.op === "max" ? "largest" : "smallest"} of ${over(n.args, depth2)}` : `the ${n.op === "max" ? "larger" : "smaller"} of ${some(n.args.map((a) => say(a, 0, depth2 + 1)))}`;
      return outer ? `(${t})` : t;
    }
    if (n.op === "/") {
      const [a, b] = n.args, sum3 = sumOf(a);
      if (sum3 && !sum3.more.length && b.v === sum3.terms.length && (isCount(b) || b.t === "lit")) {
        const t = `the average of ${over(sum3.terms, depth2)}`;
        return outer ? `(${t})` : t;
      }
      if (a.t === "op" && a.op === "-" && a.by === void 0 && same3(a.args[1], b)) {
        const [x, y] = apart4(b, a.args[0], 1, depth2), t = `the change from ${x} to ${y}`;
        return outer ? `(${t})` : t;
      }
    }
    if (n.op === "*" && n.args.some((a) => (a.t === "lit" || a.given) && a.v === 100)) {
      const x = n.args.find((a) => !((a.t === "lit" || a.given) && a.v === 100));
      if (x?.t === "op" && (x.op === "/" || x.op === "-")) {
        const t = say(x, 0, depth2 + 1);
        return t.startsWith("the change") || t.startsWith("the average") ? outer ? `(${t}, in percent)` : t + ", in percent" : (outer ? `(${t} \xD7 100)` : t + " \xD7 100").replace(/^([^()]* [−+] [^()]*) × 100$/, "($1) \xD7 100");
      }
    }
    if (n.op === "neg") return "\u2212" + say(n.args[0], 3, depth2 + 1);
    if (SIGN2[n.op] && n.args.length === 2) {
      if (n.op === "+") {
        const z = n.args.findIndex((a) => a.v === 0 && a.t === "lit" && works2(lits[a.id]));
        if (z >= 0) return say(n.args[1 - z], outer, depth2 + 1);
      }
      const r = RANK2[n.op], [x, y] = apart4(...n.args, r, depth2), t = x + SIGN2[n.op] + (/[-/%]/.test(n.op) ? say2(n.args[1], y, r + 0.5, depth2) : y);
      return outer > r ? `(${t})` : t;
    }
    if (!/^[a-z]+\d*$/.test(n.op) || /^(imul|clz)/.test(n.op)) return "\u2026";
    return `${n.op}(${n.args.map((a) => say(a, 0, depth2 + 1)).join(", ")})`;
  }
  const apart4 = (a, b, r, depth2) => {
    const x = say(a, r, depth2 + 1), y = say(b, r, depth2 + 1), f = (n) => n.t === "lit" && lits[n.id].label;
    return x === y && f(a) && f(b) && f(a) !== f(b) ? [f(a), f(b)] : [x, y];
  };
  const say2 = (n, was, r, depth2) => {
    const s = say(n, r, depth2 + 1);
    return s.startsWith("(") ? s : was;
  };
  function over(terms, depth2) {
    const t = terms[0], l = t.t === "lit" ? lits[t.id] : null, k = terms.length, w = t.t === "parse" && written6(t.str);
    if (w) {
      const x = lits[w.lit.id], one2 = terms.every((t2) => written6(t2.str)?.lit.id === x.id);
      return `${k} numbers in ${one2 ? tidy(x) || "a text" : "the data"}`;
    }
    if (l && !/\[/.test(l.label || "")) return `${k} numbers` + (/\./.test(l.label || "") ? ` in ${l.label.replace(/\.[^.]*$/, "")}` : "");
    if (l && /\[\d+\]$/.test(l.label) && !/\[\d+\].*\[\d+\]$/.test(l.label)) return `the ${k} numbers in ${tidy(l) || "a list"}`;
    if (l && /\[\d+\]$/.test(l.label)) return `${k} numbers in ${l.label.replace(/\[.*$/, "") || "a list"}`;
    const each = say(t, 2, depth2 + 1).replace(/([\w$]+)\[\d+\](?=\[\d+\])/g, "$1[\u2026]");
    return `${/…(?!\])/.test(each) || each.length > 60 ? "a longer formula" : each} over ${k} rows`;
  }
  return { say, shape: shape2, sumOf, what };
}
var spot4 = (source2, lit, a = 0, b = Infinity) => {
  const quoted = lit.kind === "str" ? 1 : 0, exact = typeof lit.value === "string" && lit.raw.slice(quoted, lit.raw.length - quoted) === lit.value;
  const start2 = exact ? lit.start + quoted + a : lit.start, end = exact ? lit.start + quoted + Math.min(b, lit.value.length) : lit.end;
  return { ...place(source2, { start: start2, end }), column: start2 - source2.lastIndexOf("\n", start2 - 1), label: lit.label || "", id: lit.id, ...lit.html && { html: true } };
};
var ODD = ["lost", "name", "comparison", "code", "outside", "random", "date"];
var KIND = { random: "random", date: "date", outside: "outside" };
function verdict(p, node, s, e) {
  const { source: source2, lits } = p, got = pieces3(node, s, e), paint2 = p.painter ||= painter(source2, lits);
  if (!got.length) return { kind: "unknown", from: [], why: "Backwrite lost the trail of this one" };
  const each = got.map((x) => one2(x));
  if (each.length === 1) return each[0];
  const from2 = each.flatMap((x) => x.from), kinds = new Set(each.map((x) => x.kind));
  if (kinds.size === 1 && kinds.has("typed")) return { kind: "typed", from: from2, ids: each.flatMap((x) => x.ids), split: true, odd: [] };
  if (kinds.size === 1 && each[0].kind !== "calculated") return { ...each[0], from: from2, ids: each.flatMap((x) => x.ids || []) };
  if (kinds.has("unknown")) return { kind: "unknown", from: from2, why: "Backwrite lost the trail of a part of this" };
  return { kind: kinds.size === 1 ? each[0].kind : "mixed", from: from2, ids: each.flatMap((x) => x.ids || []), glued: true, odd: each.flatMap((x) => x.odd || []), pieces: got.map((x, i2) => ({ said: (x.said ?? String(node.v)).trim(), kind: each[i2].kind, lines: each[i2].from.map((f) => f.line) })) };
  function one2(x) {
    if (x.lit) return { kind: "typed", from: [spot4(source2, lits[x.lit.id], x.a, x.b)], ids: [x.lit.id], odd: [] };
    if (!x.num) return strange(parts(x.node, lits));
    const seen2 = {};
    let n = bare3(x.num, seen2, lits), limit = null;
    for (let i2 = 0; i2 < 20 && n.t === "op" && (n.op === "max" || n.op === "min") && n.args.length > 1; i2++) {
      if (new Set(n.args.map((a) => paint2.shape(a))).size === 1) break;
      const win = n.args.find((a) => a.v === n.v), rest2 = n.args.filter((a) => a !== win), top = bare3(win, {}, lits);
      if (top.t !== "lit" || !rest2.some((a) => bare3(a, {}, lits).t === "op")) break;
      const other = p.OPS?.[n.op] ?? Math[n.op];
      limit = { op: n.op, at: n.at, value: rest2.length ? other(...rest2.map((a) => a.v)) : void 0 };
      n = top;
    }
    const made3 = n.made || seen2.sum?.made || n.at || first(n);
    const base = { made: made3 ? place(source2, made3) : null, rounded: !!seen2.rounded, odd: [], num: n, ...limit && { limit: { op: limit.op, value: limit.value, ...limit.at && place(source2, limit.at) } } };
    if (n.t === "lit" && lits[n.id].role === "loop") return { ...base, kind: "counted", loop: true, made: place(source2, lits[n.id]), from: [], ids: [] };
    if (n.t === "lit" && x.num !== n && !limit && lits[n.id].role === "formula" && lits[n.id].tight) return { ...base, kind: "typed", constant: true, from: [spot4(source2, lits[n.id])], ids: [n.id], is: paint2.say(x.num) };
    if (n.t === "lit") return { ...base, kind: "typed", from: [spot4(source2, lits[n.id])], ids: [n.id], ...seen2.sum && !n.tally && /\]/.test(lits[n.id].label || "") && { alone: true } };
    if (n.t === "parse") {
      const w = written6(n.str);
      if (w) return { ...base, kind: "typed", from: [spot4(source2, lits[w.lit.id], w.a, w.b)], ids: [w.lit.id] };
    }
    const r = parts(n, lits);
    if (r.odd.length && r.odd.some((o) => o.far)) return { ...base, kind: "unknown", from: [], why: "this took more steps than Backwrite can follow" };
    const data2 = r.lits.filter((l) => !works2(lits[l.id]) && !l.tally && !(l.v === 0 && lits[l.id].begins)), inputs2 = [...data2.map((l) => ({ id: l.id, node: l, at: spot4(source2, lits[l.id]) })), ...r.texts.map((t) => ({ id: t.lit.id, node: t.node, at: spot4(source2, t.lit, t.a, t.b), text: true }))];
    const from3 = inputs2.map((i2) => i2.at).sort((a, b) => a.start - b.start), ids2 = [...new Set(inputs2.map((i2) => i2.id))], formula = r.lits.filter((l) => works2(lits[l.id]) && !l.tally && l.v !== 0);
    if (r.odd.length) return { ...base, ...strange(r), num: n, ...inputs2.length ? { kind: "mixed", from: from3, ids: ids2 } : {}, odd: r.odd, is: paint2.say(n) };
    if (!inputs2.length && !r.odd.length && r.lits.length && r.lits.length <= 2 && r.ops <= 1 && r.lits.some((l) => lits[l.id].role === "loop") && r.lits.every((l) => lits[l.id].role === "loop" || Math.abs(l.v) <= 1)) return { ...base, kind: "counted", loop: true, from: [], ids: [] };
    if (isCount(n) || r.counts.length && !inputs2.length && (r.tally || !r.ops || r.counts.length === 1 && !formula.length)) {
      const o = r.counts[0]?.o;
      return { ...base, kind: "counted", from: [], ids: [], ...o?.at && { made: place(source2, o.at) }, of: o && o.steps === void 0 ? paint2.what(o) : null, letters: !!o?.letters, placed: !!o?.nth };
    }
    if (n.v === 0 && !inputs2.length && !r.counts.length && r.lits.some((l) => l.v === 0 && lits[l.id].begins)) return { ...base, kind: "typed", start: true, from: [spot4(source2, lits[r.lits.find((l) => l.v === 0 && lits[l.id].begins).id])], ids: [] };
    if (!inputs2.length && !r.counts.length && formula.length) return { ...base, kind: "typed", constant: true, from: formula.map((l) => spot4(source2, lits[l.id])).sort((a, b) => a.start - b.start), ids: formula.map((l) => l.id), is: paint2.say(n) };
    if (inputs2.length === 1 && !r.counts.length && formula.every((l) => isPow(l.v)) && r.lits.length - formula.length <= 1 && Math.abs(Math.log10(Math.abs(n.v / inputs2[0].node.v)) % 1) % 1 < 1e-9 && only(n)) return { ...base, kind: "typed", scaled: true, from: from3, ids: ids2 };
    const nil = (n2) => n2.t === "op" && n2.op === "*" && n2.args.some((a) => a.t === "lit" && a.v === 0 && lits[a.id].tight), own8 = formula.find((l) => l.v === n.v && l.v !== 0);
    const says2 = !own8 || !has(n, nil) || !inputs2.length || inputs2.length > 60 || inputs2.some((i2) => typeof i2.node.v !== "number") || r.size > 5e3 || inputs2.some((i2) => [1.37, 2.1, 0.4].some((k) => {
      const v = replay(n, i2.node, i2.node.v * k + 1);
      return v === void 0 || !Object.is(v, n.v);
    }));
    if (!says2) return { ...base, kind: "typed", dropped: true, from: [spot4(source2, lits[own8.id])], ids: [own8.id], data: from3 };
    return { ...base, kind: "calculated", from: from3, ids: ids2, counts: r.counts.length, is: paint2.say(n), sum: paint2.sumOf(n)?.terms.length };
  }
  function only(n) {
    return n.t === "lit" || n.t === "parse" || n.t === "k" || n.t === "op" && (/^([*/]|neg)$/.test(n.op) || DISPLAY.test(n.op)) && n.args.every(only);
  }
  function strange(r) {
    const o = [...r.odd].sort((a, b) => ODD.indexOf(a.kind) - ODD.indexOf(b.kind))[0];
    if (!o) return { kind: r.texts.length === 1 ? "typed" : "unknown", from: r.texts.map((t) => spot4(source2, t.lit, t.a, t.b)), ids: r.texts.map((t) => t.lit.id), odd: [], why: "Backwrite can't follow what the code does with this text" };
    const at3 = o.at && place(source2, o.at);
    return { kind: KIND[o.kind] || "unknown", from: [], ids: [], odd: r.odd, made: at3, now: !!o.now, via: at3 && snippet(at3.text) };
  }
  function first(n) {
    for (let i2 = 0; i2 < 50 && n?.t === "op"; i2++) {
      if (n.made) return n.made;
      n = n.args.find((a) => a.t === "op");
    }
    return null;
  }
}
var at2 = (w) => w ? ` (line ${w.line})` : "";
var HOW = { typed: "typed in", calculated: "calculated", counted: "counted", random: "random", date: "from a date", outside: "from outside the code", mixed: "worked out partly from something that is not in the code" };
function together3(list3) {
  const by = /* @__PURE__ */ new Map();
  for (const p of list3) by.set(p.kind, [...by.get(p.kind) || [], p]);
  return and2([...by].map(([kind, l]) => `${some([...new Set(l.map((p) => short3(p.said)))])} ${new Set(l.map((p) => p.said)).size > 1 ? "are" : "is"} ${HOW[kind] || "unknown"}${kind === "typed" ? " on " + lines(l.flatMap((p) => p.lines)) : ""}`));
}
function sentence(x, source2) {
  const one2 = x.from[0], where = one2 && (one2.html ? "into the page's HTML" + (one2.line ? `, line ${one2.line}` : "") : `on ${lines(x.from.map((f) => f.line))}`), named2 = one2?.label && !one2.html && /^[\w$][\w$.[\]]*$/.test(one2.label) ? `, as \`${one2.label.length > 60 ? "\u2026" + one2.label.slice(-60).replace(/^[\w$]*/, "") : one2.label}\`` : "";
  switch (x.kind) {
    case "typed": {
      if (x.limit) return `Typed in ${where}. The calculation beside it gives ${short3(x.limit.value)}, and ${snippet(x.limit.text || "Math." + x.limit.op)} shows the ${x.limit.op === "max" ? "larger" : "smaller"} of the two.`;
      if (x.start) return `Typed in ${where}: the 0 it starts from. Nothing was added to it in this run.`;
      if (x.split) return `Typed in ${where}, in ${x.from.length} pieces that the code puts together.`;
      if (x.constant) return `Worked out from nothing but numbers typed in the formula ${where}${x.is && x.is.length < 40 && x.is !== String(x.value) ? `: ${x.is}` : ""}. None of the data goes into it.`;
      if (x.dropped) return `Typed in ${where}. The formula there also reads data, but that has no effect on the result.`;
      if (x.alone) return `A sum of only one number, typed in ${where}${named2}.`;
      if (x.scaled && one2.text.replace(/^\D+/, "") !== x.shows) return `Typed in ${where}${named2}, written there as ${one2.text.slice(0, 24)}.`;
      return `Typed ${one2.html ? "" : "in "}${where}${named2}.`;
    }
    case "calculated":
      if (x.glued) return `Calculated, in pieces that the code puts together.${x.from.length ? ` It uses numbers typed in on ${lines(x.from.map((f) => f.line))}.` : ""}`;
      return `Calculated${x.is.length > 110 || /…(?!\])/.test(x.is) ? " in a longer formula" : ": " + x.is}${x.rounded ? ", rounded" : ""}${x.made ? at2(x.made) : ""}.${x.from.length ? ` It uses ${x.from.length === 1 ? "the number" : x.from.length + " numbers"} typed in on ${lines(x.from.map((f) => f.line))}.` : ""}`;
    case "mixed":
      return x.glued ? `Put together from pieces: ${together3(x.pieces)}.` : `Worked out from numbers typed in on ${lines(x.from.map((f) => f.line))} and from ${origins(x.odd, source2)}.`;
    case "counted":
      return x.loop ? `Counted: the first turn of a loop${at2(x.made)}.` : x.placed ? `Counted: the place of an item in a list${x.made ? at2(x.made) : ""}.` : x.of ? `Counted: how many ${x.letters ? "letters" : "items"} there are in \`${x.of}\`${x.made ? at2(x.made) : ""}.` : `Counted while the code runs${x.made ? at2(x.made) : ""}.`;
    case "random":
      return `Random: it comes from ${x.via || "a random number"}${x.made ? at2(x.made) : ""} and changes every time.`;
    case "date":
      return `Comes from ${x.now ? "the current date and time" : "a date"}${x.via ? `, ${x.via}${at2(x.made)}` : ""}.`;
    case "outside":
      return `Comes from outside the code${x.via ? `, through ${x.via}${at2(x.made)}` : ""}.`;
    default:
      return `Backwrite can't tell where this comes from${x.via ? `: the trail ends at ${x.via}${at2(x.made)}` : x.why ? `: ${x.why}` : ""}.`;
  }
}
var short3 = (v) => typeof v === "number" ? String(Number(v.toPrecision(10))) : String(v);
function origins(odd3, source2) {
  const names5 = { random: "a random number", date: "the current date and time", outside: "something from outside the code" };
  return and2([...new Set(odd3.map((o) => (names5[o.kind] || "something Backwrite can't follow") + (o.at ? `, ${snippet(source2.slice(o.at.start, o.at.end))} (line ${lineOf(source2, o.at.start)})` : "")))].slice(0, 3));
}

// src/xray.js
var numbersIn = (text) => [...String(text).matchAll(/\d{4}-\d\d?-\d\d?|\d{1,2}([/.])\d{1,2}\1\d{4}|\d{1,2}:\d\d(?::\d\d)?|(?<![\p{L}\d_])(?:\d{1,3}(?:\.\d{3})+,\d\d?(?!\d)|\d+,(?:\d\d(?![\d,])|\d(?=\s?%))|(?:\d{1,3}(?:[,\u202f\u00a0]\d{3})+(?!\d)|\d{1,2}(?:,\d\d)+,\d{3}(?!\d)|\d+)(?:\.\d+)?)/gu)].map((m) => ({ text: m[0], at: m.index }));
var amount = (t) => /[-:/]|\..*\..*\d{4}/.test(t) ? NaN : Number(/,\d\d?$/.test(t) ? t.replace(/\./g, "").replace(",", ".") : t.replace(/[,\u202f\u00a0]/g, ""));
var sign2 = (t, at3) => /(^|[\s(:$€£¥])[-−]\s?(?:[A-Z]{0,3}[$€£¥₹]\s?)?$/.test(t.slice(0, at3)) ? -1 : 1;
var SHOWN2 = /^(text|log|return)$/;
var FN10 = /Function(Expression|Declaration)$/;
var kidsOf = (n) => {
  const out = [];
  for (const k in n) {
    const v = n[k];
    for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === "string") out.push(c);
  }
  return out;
};
function numbers2(p, only) {
  const out = [];
  for (const o of [...p.outputs.values(), ...p.blind.values()]) {
    if (only !== void 0 && o.key !== only || !SHOWN2.test(o.kind) || o.el && o.el.isConnected === false || o.el && hidden2(o.el)) continue;
    const text = String(u(o.value) ?? "");
    if (typeof o.value === "object" && o.value !== null && !(o.value instanceof N)) continue;
    numbersIn(text).flatMap((m) => apart3(o.node, m)).forEach((m, i2) => out.push({ o, key: o.key, nth: i2, text, shows: m.text, at: m.at, value: amount(m.text) * sign2(text, m.at) }));
  }
  return out;
}
function apart3(node, m) {
  if (!(node instanceof N) || !/^\d+,\d+$/.test(m.text)) return [m];
  const at3 = m.text.indexOf(","), [a, b] = [[m.at, m.at + at3], [m.at + at3 + 1, m.at + m.text.length]].map(([s, e]) => attempt9(() => pieces3(node, s, e)) || []), one2 = (l) => l.length === 1 && (l[0].num || l[0].lit);
  return one2(a) && one2(b) && one2(a) !== one2(b) ? m.text.split(",").map((text, i2) => ({ text, at: m.at + (i2 ? at3 + 1 : 0) })) : [m];
}
var hidden2 = (el) => !!(el.nodeType === 1 ? el : el.parentNode)?.closest?.("script,style,template,title,option,noscript");
function given2(p, first, known4) {
  const doc = p.page;
  if (!doc?.body || first == null) return [];
  const d = doc.implementation.createHTMLDocument("");
  d.body.innerHTML = first;
  const texts3 = (root3) => {
    const w = doc.createTreeWalker(root3, 4), l = [];
    let n;
    while (n = w.nextNode()) if (n.data.trim() && !hidden2(n)) l.push(n);
    return l;
  };
  const was = new Set(texts3(d.body).map((n) => n.data.trim())), out = [];
  let k = 0;
  for (const n of texts3(doc.body)) {
    if (known4.has(n) || known4.has(n.parentNode)) continue;
    const mine = was.has(n.data.trim());
    numbersIn(n.data).forEach((m, i2) => {
      const s = first.indexOf(n.data), sure = mine && s >= 0 && first.indexOf(n.data, s + 1) < 0, start2 = s + m.at;
      out.push({ el: n, key: "html:" + k, nth: i2, text: n.data, shows: m.text, at: m.at, value: amount(m.text) * sign2(n.data, m.at), ...mine ? { kind: "typed", ids: [], odd: [], from: [{ html: true, ...sure && { line: lineOf(first, start2), start: start2, end: start2 + m.text.length }, text: m.text }] } : { kind: "unknown", from: [], ids: [], why: "Backwrite did not see the code write it" } });
    });
    k++;
  }
  return out;
}
var HOW2 = /^(toFixed|toPrecision|toLocaleString|toString|padStart|padEnd|slice|substring|substr|setTimeout|setInterval|repeat|parseInt|NumberFormat|DateTimeFormat|format|charAt|at|splice|createElement\w*|setAttribute\w*|querySelector\w*|getContext|animate|scrollTo|add|push|log)$/;
var LOOKS = /(digits|width|height|size|margin|padding|radius|opacity|index|delay|duration|speed|ease|color|zoom|font|stroke|dash|angle|\.[xyzr]\d?$)/i;
function dataOf(p) {
  const at3 = new Map(p.lits.map((l) => [l.start, l])), skip = /* @__PURE__ */ new Set();
  (function walk3(n, inside5) {
    if (n.type === "CallExpression" || n.type === "NewExpression") {
      const f = n.callee, name = f.type === "MemberExpression" ? f.property.name : f.name, how = HOW2.test(name || "") && name !== "push" && name !== "add" && name !== "log";
      walk3(f, inside5);
      for (const a of n.arguments) walk3(a, inside5 || how || f.type === "MemberExpression" && /^(Literal|UnaryExpression)$/.test(a.type) && !/^(push|unshift|set|add|log|of|concat)$/.test(name));
      return;
    }
    if (inside5 && at3.has(n.start) && /^(Literal|UnaryExpression)$/.test(n.type)) skip.add(at3.get(n.start).id);
    if (FN10.test(n.type)) inside5 = false;
    kidsOf(n).forEach((c) => walk3(c, inside5));
  })(p.ast, false);
  const texts3 = /* @__PURE__ */ new Set(), seen2 = /* @__PURE__ */ new Set(), stack = [...p.outputs.values()].map((o) => o.node).filter(Boolean);
  while (stack.length) {
    const n = stack.pop();
    if (seen2.has(n)) continue;
    seen2.add(n);
    if (n.t === "parse") for (const id3 of allLits(n)) texts3.add(id3);
    stack.push(...kids(n));
  }
  return p.lits.filter((l) => l.kind === "num" ? typeof l.value === "number" && !works2(l) && !skip.has(l.id) && !LOOKS.test((l.label || "").match(/\.?[^.]*$/)[0]) : texts3.has(l.id) && /\d/.test(l.raw));
}
var more2 = (v, i2, big) => {
  const f = big ? 2.3 : 1.08 + 0.32 * (i2 * 0.618034 % 1), x = v * f;
  return v === 0 ? 1 + i2 % 3 : Number.isInteger(v) ? Math.round(x) === v ? v + Math.sign(v) : Math.round(x) : Number(x.toFixed((String(v).split(".")[1] || "").length + 1));
};
function changed(source2, list3) {
  for (const [l, i2, big] of [...list3].sort((a, b) => b[0].start - a[0].start)) {
    const text = l.kind === "num" ? ((x) => x < 0 && l.tight ? `(${x})` : String(x))(more2(l.value, i2, big)) : ((k) => (l.write ?? ((x) => x))((l.write ? l.value : l.raw).replace(/\d{4}-\d\d-\d\d|(?<![\p{L}\d_.])\d+(?:\.\d+)?(?![\p{L}\d_])/gu, (m) => /-/.test(m) ? m : String(more2(Number(m), i2 + k++, big)))))(0);
    source2 = splice(source2, { start: l.start, end: l.end, text });
  }
  return source2;
}
function checksOf(p, start2) {
  const path = [];
  let n = p.ast;
  while (n) {
    path.push(n);
    n = kidsOf(n).find((c) => c.start <= start2 && c.end > start2);
  }
  const out = [], add2 = (at3, how) => {
    if (!(at3.start <= start2 && at3.end > start2)) out.push({ start: at3.start, end: at3.end, how, test: at3 });
  };
  const leaves2 = (s) => s && (/^(Return|Throw|Continue|Break)Statement$/.test(s.type) || s.type === "BlockStatement" && s.body.some(leaves2));
  for (let i2 = path.length - 1; i2 > 0; i2--) {
    const c = path[i2], up = path[i2 - 1];
    if (FN10.test(c.type)) break;
    if (up.type === "IfStatement" || up.type === "ConditionalExpression") add2(up.test, c === up.consequent);
    else if (up.type === "LogicalExpression" && c === up.right) add2(up.left, up.operator === "&&");
    else if (up.type === "SwitchCase" && up.test) add2(up.test, "case");
    else if (up.body && Array.isArray(up.body)) for (const s of up.body) {
      if (s === c) break;
      if (s.type === "IfStatement" && !s.alternate && leaves2(s.consequent)) add2(s.test, false);
    }
  }
  return out;
}
function loopTests(ast) {
  const out = /* @__PURE__ */ new Set();
  (function walk3(n) {
    if (/^(For|While|DoWhile)Statement$/.test(n.type) && n.test) (function inner2(t) {
      out.add(t.start + ":" + t.end);
      kidsOf(t).forEach(inner2);
    })(n.test);
    kidsOf(n).forEach(walk3);
  })(ast);
  return out;
}
Program.prototype.xray = function(key, { ms = 1500 } = {}) {
  if (key !== null && typeof key === "object") {
    ms = key.ms ?? ms;
    key = void 0;
  }
  const own8 = key === void 0 ? void 0 : typeof key === "string" && key.startsWith("html:") ? key : this.find(key)?.key;
  if (key !== void 0 && own8 === void 0) return { numbers: [], tried: { runs: 0, changed: 0, of: 0, checks: 0, done: true }, late: this.late };
  const p = attempt9(() => this.labelled()), from2 = p && !p.error === !this.error ? p : null;
  const items = [], until2 = Date.now() + ms;
  const seen2 = /* @__PURE__ */ new Set();
  if (from2) for (const x of numbers2(from2)) {
    const mine = this.find(x.key);
    if (mine && String(u(mine.value)) === x.text || x.o.kind === "return" && !mine) {
      items.push(judge2(from2, x));
      seen2.add(x.key);
    }
  }
  for (const x of numbers2(this)) if (!seen2.has(x.key)) {
    const y = judge2(this, x);
    items.push(y);
    if (y.kind === "unknown" && !y.via && from2 && !x.o.late) y.why = "it came out differently when the program was run a second time";
  }
  const known4 = new Set((from2 ? [...from2.outputs.values(), ...from2.blind.values()] : []).filter((o) => o.kind === "text").map((o) => o.el));
  if (from2?.page?.body && this.opts.root && !this.opts.build?.page) items.push(...given2(from2, this.opts.page?.() ?? null, known4));
  order(items);
  const tried = { runs: 0, changed: 0, of: 0, checks: 0, done: true };
  if (from2 && ms > 0) {
    try {
      experiment(this, from2, items, tried, until2);
    } catch (e) {
      tried.done = false;
      tried.failed = String(e?.message ?? e);
    }
  } else tried.done = false;
  const facts = attempt9(() => notes(items, from2 || this)) || /* @__PURE__ */ new Map();
  const out = items.filter((x) => own8 === void 0 || x.key === own8).map((x) => finish(this, x, facts.get(x)));
  return { numbers: out, tried, late: this.late };
};
Program.prototype.origin = function(key, how) {
  const html = typeof key === "string" && key.startsWith("html:"), o = html ? null : this.find(key), x = this.xray(html ? key : o?.key ?? key, how);
  if (!o && !x.numbers.length) return null;
  const says2 = x.numbers.length ? x.numbers.map((n) => x.numbers.length > 1 ? `${n.shows}: ${n.says}` : n.says).join(" ") : attempt9(() => {
    const p = this.labelled(), e = p?.find(o.key), v = e?.node && verdict(p, e.node, 0, String(e.value).length);
    return v && sentence({ ...v, shows: String(e.value) }, p.source);
  }) || "Backwrite can't tell where this comes from.";
  return JSON.parse(JSON.stringify({ key: o?.key ?? key, value: o ? u(o.value) : x.numbers[0].text, says: says2, numbers: x.numbers, tried: x.tried }));
};
var attempt9 = (f) => {
  try {
    return f();
  } catch {
    return null;
  }
};
var PLAIN = { from: [], ids: [], odd: [] };
function judge2(p, x) {
  const node = x.o.node, v = node instanceof N && !x.o.blind ? attempt9(() => verdict(p, node, x.at, x.at + x.shows.length)) : null;
  return { ...x, el: x.o.el, site: x.o.site, ...PLAIN, ...v || { kind: "unknown", why: "it reached the page without a trail" } };
}
function order(items) {
  const el = (x) => x.el?.nodeType ? x.el : null;
  items.sort((a, b) => el(a) && el(b) && a.el !== b.el && a.el.ownerDocument === b.el.ownerDocument ? a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1 : a.el === b.el && a.key === b.key ? a.nth - b.nth : 0);
}
function experiment(self, p, items, tried, until2) {
  const data2 = dataOf(p), index = new Map(data2.map((l, i2) => [l.id, i2])), base = new Map(items.map((x) => [x, x])), all4 = items.filter((x) => x.o);
  const time2 = (cost2) => Date.now() + cost2 < until2;
  let cost = p.took || 1;
  const go = (source2, force) => {
    const t = Date.now(), q = attempt9(() => self.labelled(source2, force));
    cost = Math.max(cost, Date.now() - t);
    tried.runs++;
    return q && !q.error === !p.error ? q : null;
  };
  const done = /* @__PURE__ */ new Set(), read4 = (q) => {
    const m = /* @__PURE__ */ new Map();
    for (const x of numbers2(q)) m.set(x.key + "#" + x.nth, x);
    return m;
  };
  tried.of = data2.length;
  for (const x of all4) {
    x.stood = /* @__PURE__ */ new Set();
    x.left = /* @__PURE__ */ new Set();
    x.went = false;
  }
  const look5 = (q, list3) => {
    const now2 = read4(q), ids2 = new Set(list3.map((l) => l.id));
    for (const i2 of ids2) done.add(i2);
    for (const x of all4) {
      const y = now2.get(x.key + "#" + x.nth), typed2 = x.kind === "typed", own8 = x.ids.some((i2) => ids2.has(i2));
      if (!typed2) {
        if (own8 && (!y || y.shows !== x.shows)) x.went = true;
        else if (own8) x.quiet = (x.quiet || 0) + 1;
        continue;
      }
      if (own8) continue;
      if (y?.shows === x.shows || [...now2.values()].some((z) => z.o.site === x.site && z.shows === x.shows && z.o.node && x.ids.length && x.ids.every((i2) => attempt9(() => allLits(z.o.node).has(i2))))) for (const i2 of ids2) x.stood.add(i2);
      else x.left.add(ids2);
    }
  };
  if (data2.length > 1) {
    const bits4 = Math.ceil(Math.log2(data2.length));
    for (let b = 0; b < bits4; b++) for (const side of [0, 1]) {
      if (!time2(cost)) {
        tried.done = false;
        break;
      }
      const list3 = data2.filter((l, i2) => (i2 >> b & 1) === side), q = go(changed(p.source, list3.map((l) => [l, index.get(l.id)])));
      if (q) look5(q, list3);
      else tried.broke = (tried.broke || 0) + 1;
    }
  } else if (data2.length) {
    const q = time2(cost) && go(changed(p.source, [[data2[0], 0]]));
    if (q) look5(q, data2);
    else tried.done = false;
  }
  const still2 = all4.filter((x) => x.kind === "calculated" && !x.went && x.ids.some((i2) => index.has(i2)));
  if (still2.length && time2(cost)) {
    const list3 = data2.filter((l) => still2.some((x) => x.ids.includes(l.id))), q = go(changed(p.source, list3.map((l) => [l, index.get(l.id), true])));
    if (q) {
      look5(q, list3);
      for (const x of still2) x.pushed = true;
    }
  }
  tried.changed = done.size;
  const tests = /* @__PURE__ */ new Map();
  for (const x of all4) if (x.left?.size) {
    const could = data2.filter((l) => [...x.left].some((s) => s.has(l.id)) && !x.stood.has(l.id));
    x.movers = [];
    for (const l of could.slice(0, 8)) {
      if (!tests.has(l.id)) {
        if (!time2(cost)) {
          tried.done = false;
          break;
        }
        const q = go(changed(p.source, [[l, index.get(l.id), false]]));
        tests.set(l.id, q && read4(q));
      }
      const now2 = tests.get(l.id), y = now2?.get(x.key + "#" + x.nth);
      if (now2 && y?.shows !== x.shows) x.movers.push(l);
      else if (now2) x.stood.add(l.id);
    }
  }
  const typed = all4.filter((x) => x.kind === "typed"), loops = loopTests(p.ast);
  for (const x of typed) x.checks = [...new Map(x.from.filter((f) => !f.html).flatMap((f) => checksOf(p, f.start)).map((c) => [c.start, c])).values()].slice(0, 6).map((c) => ({ ...place(p.source, c), how: c.how }));
  const near2 = new Set(typed.flatMap((x) => (x.checks || []).map((c) => c.start))), turns2 = typed.length ? [...p.choices].filter(([k, c]) => c.at && c.seq.length && k[0] === "m" && !loops.has(c.at.start + ":" + c.at.end)) : [];
  turns2.sort((a, b) => near2.has(b[1].at.start) - near2.has(a[1].at.start));
  const cases = [...new Map(typed.flatMap((x) => (x.checks || []).filter((c) => c.how === "case")).map((c) => [c.start, c])).values()].map((at3) => [at3, p.lits.find((l) => l.start === at3.start && l.end === at3.end)]).filter(([, l]) => l);
  for (const [k, c] of [...cases.map(([at3, l]) => [null, { at: at3, seq: ["case"], l }]), ...turns2.slice(0, 24)]) {
    if (!time2(cost)) {
      tried.done = false;
      break;
    }
    const q = c.l ? go(splice(p.source, { ...c.at, text: c.l.kind === "num" ? String(c.l.value + 987654321) : JSON.stringify(c.l.value + "") })) : go(p.source, /* @__PURE__ */ new Map([[k, c.seq.map((v) => !v)]]));
    if (!q) continue;
    tried.checks++;
    const now2 = read4(q);
    for (const x of typed) {
      const y = now2.get(x.key + "#" + x.nth), hit = x.checks.find((h) => h.start >= c.at.start && h.start < c.at.end || h.start <= c.at.start && h.end >= c.at.end);
      if (!y || y.shows === x.shows || y.text.replace(y.shows, "") !== x.text.replace(x.shows, "")) continue;
      const v = attempt9(() => verdict(q, y.o.node, y.at, y.at + y.shows.length));
      if (v?.kind === "typed" && v.ids.join() === x.ids.join()) continue;
      const other = { shows: y.shows, value: y.value, kind: v?.kind || "unknown", ...v?.is && { is: v.is }, ...v?.from?.[0]?.label && { label: v.from[0].label } };
      if (hit) hit.else ??= other;
      else x.checks.push({ ...place(p.source, c.at), how: c.seq[0], else: other });
    }
  }
}
var movers = (by) => {
  const named2 = [...new Set(by.filter((l) => l.label).map((l) => `\`${l.label}\``))], shown3 = named2.slice(0, 3), left2 = named2.length - shown3.length + by.filter((l) => !l.label).length;
  return [...shown3, ...left2 ? [left2 === 1 ? shown3.length ? "another number" : "a number" : `one of ${left2} ${shown3.length ? "other " : ""}numbers`] : []].join(" or ");
};
function finish(self, x, facts) {
  const says2 = [sentence(x, self.source)], checks2 = (x.checks || []).map(({ test, ...c }) => c), moves2 = !x.o ? null : x.kind === "typed" ? { changed: x.stood?.size || 0, moved: !!x.movers?.length, by: (x.movers || []).map((l) => ({ label: l.label, line: lineOf(self.source, l.start) })) } : x.kind === "calculated" || x.kind === "mixed" ? { moved: !!x.went, tried: !!(x.went || x.quiet) } : null;
  if (x.kind === "typed" && !x.limit) {
    const c = checks2.find((c2) => c2.else) || checks2[0];
    if (c) says2.push(c.how === "case" ? `It is chosen by the \`case\` on line ${c.line}${c.else ? `. Without it, it would say ${c.else.shows}${c.else.kind === "calculated" ? ", calculated" : ""}` : ""}.` : `It is chosen by a check on line ${c.line}, ${snippet(c.text)}${c.else ? `. The other way round, it would say ${c.else.shows}${c.else.kind === "calculated" ? ", calculated" : c.else.kind === "typed" ? ", also typed in" : ""}` : ""}.`);
    if (moves2?.by.length) says2.push(`It changes when ${movers(moves2.by)} (${lines(moves2.by.map((l) => l.line))}) changes.`);
    else if (moves2?.changed && !x.left?.size) says2.push(`It stayed the same when ${moves2.changed === 1 ? "another number in the code was" : `${moves2.changed} other numbers in the code were`} changed.`);
  }
  if (x.kind === "calculated" && x.quiet && !x.went && x.pushed) says2.push(`It stayed the same when ${x.from.length === 1 ? "that was" : "those were"} changed.`);
  const el = x.el && (x.o ? self.find(x.key)?.el : live3(self, x.el)), n = {
    key: x.key,
    nth: x.nth,
    text: x.text,
    shows: x.shows,
    at: x.at,
    value: x.value,
    kind: x.kind,
    says: says2.join(" "),
    from: x.from,
    ...x.made && { made: x.made },
    ...x.is && { formula: x.is },
    ...x.limit && { limit: x.limit },
    ...checks2.length && { checks: checks2 },
    ...moves2 && { moves: moves2 },
    notes: facts || []
  };
  for (const k of ["split", "constant", "dropped", "alone", "scaled"]) if (x[k]) n[k] = true;
  Object.defineProperty(n, "el", { value: el || null, enumerable: false });
  return n;
}
function live3(self, el) {
  const way2 = [], root3 = self.opts.root;
  let n = el;
  const top = el.ownerDocument.body, stop = root3 === root3.ownerDocument.body ? top : top.firstChild;
  while (n && n !== stop) {
    way2.unshift([...n.parentNode.childNodes].indexOf(n));
    n = n.parentNode;
  }
  let at3 = root3;
  for (const i2 of way2) at3 = at3?.childNodes[i2];
  return at3?.data === el.data ? at3 : null;
}
export {
  Program,
  film,
  live2 as live,
  paint,
  rank,
  run,
  score,
  still
};
