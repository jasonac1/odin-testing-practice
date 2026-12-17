export default function (arr) {
    const length = arr.length;
    let average, min, max;
    if (length <= 0) {
        average = null;
        min = null;
        max = null;
    } else {
        average = arr.reduce((acc, cur) => acc + cur, 0) / arr.length;
        min = arr.reduce((acc, cur) => (cur < acc ? cur : acc), arr[0]);
        max = arr.reduce((acc, cur) => (cur > acc ? cur : acc), arr[0]);
    }

    return {
        length,
        average,
        min,
        max,
    };
}
