var isPalindrome = function(head) {
    let slow=head, fast=head;
    while(fast !== null && fast.next !== null){
        slow= slow.next;
        fast= fast.next.next;
    }
    let prev=null;
    while(slow !== null){
        let next= slow.next;
        slow.next=prev;
        prev=slow;
        slow=next;
    }
    while(prev !== null){
        if(head.val !== prev.val){
            return false;
        }
        head= head.next;
        prev= prev.next;
    }
    return true;
};