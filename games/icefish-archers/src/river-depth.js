// The source's large dorsal fins can be taller than a drawn bow. Keep the
// projected silhouette but fit swimmers and foam below the dock along each
// camera ray. Deeper points still dive beneath the baked riverbed.
export const riverDepth=/* glsl */`
    void riverDepth(inout vec4 eye, float y) {
        float submerged=min(y, .30*y-.86);
        eye.xyz*=(cameraPosition.y-submerged)/(cameraPosition.y-y);
    }
`;
