let r;
var l = (e) => {
    if (!r) {
        const t = ({size: o = 24, ...a}, n) => {
            return e.createElement("svg", {viewBox: "0 0 20 20", fill: "currentColor", width: o, height: o, ref: n, ...a}, e.createElement("path", {d: "M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"}));
        };
        r = e.forwardRef(t);
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };