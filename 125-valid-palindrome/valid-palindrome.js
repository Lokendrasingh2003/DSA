/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    if(s.length<=1){
        return true
    }
    let str=s.toLowerCase().replace(/[^a-z0-9]/g,'')
    let left=0
    let right=str.length-1
    while(left<right){
        if(str[left]!=str[right]){
            return false
        }
        else{
            left++
            right--
        }
    }
    return true
   
}