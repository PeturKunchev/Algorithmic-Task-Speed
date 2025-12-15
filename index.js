function speed(input) {
    let data = input.trim().split(/\s+/).map(Number);
    let pos = 0;

    const N = data[pos++];
    const M = data[pos++];

    let roads = [];

    for(let i = 0; i< M; i++){
    const f = data[pos++];
    const t = data[pos++];
    const s = data[pos++];
    roads.push([f, t, s]);
    }

    roads.sort((a,b) => a[2] - b[2]);

    let bestDiff = Infinity;
    let bestL = 0;
    let bestR = 0;

    for(let l = 0; l<roads.length; l++){
        let parent = Array(N);
        let components = N;

        for(let i = 0; i < N; i++) parent[i] = i;

        function find(x) {
            while(parent[x] !== x){
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x
        }

        function unite(a,b) {
            a = find(a);
            b = find(b);

            if (a !== b) {
                parent[b] = a;
                components --;
            }
        }

        for (let r = l; r < roads.length; r++) {
            unite(roads[r][0] - 1, roads[r][1] - 1);
            if (components === 1) {
                const diff = roads[r][2] - roads[l][2];
                
                if (diff < bestDiff || (diff === bestDiff && roads[l][2] < bestL)) {
                    bestDiff = diff;
                    bestL = roads[l][2];
                    bestR = roads[r][2];
                }
                break;
            }
            
        }
    }
    return bestL + " " + bestR;
}
const input = `
7 10
1 3 2
4 2 8
1 2 11
1 4 3
1 3 6
5 3 5
3 6 9
7 6 6
5 6 3
2 5 7
`;

console.log(speed(input));
