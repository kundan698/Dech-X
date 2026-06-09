export default function page() {
   let { Cart, setCart, getLoginToken, getAddresses } = useContext(SnitchContext)


   let [getUser, setUser] = useState([])
   let findUser = () => {
      axios.get(`http://localhost:4444/websites/user-authentication/find-user`)
         .then((ress) => {
            return ress.data
         })
         .then((finalRess) => {
            if (finalRess.status == 1) {
               setUser(finalRess.data)
            }
         })
   }
   useEffect(() => {
      findUser()
   }, [])

   /* Razorpay Programming */
   const { Razorpay, error, isLoading } = useRazorpay()

   /* Closed */
   const [getPayment, setPayment] = useState('tab1')
   const Payment = [
      { id: 'tab1', names: 'UPI', logos: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-gringotts/images/upi.svg', offer: 'Save upto Rs.234 13 offer available...', des: 'Pay by any UPI App' },
      { id: 'tab2', names: 'Credit/Debit/ ATM Card', logos: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-gringotts/images/card.svg', offer: 'Save upto Rs.456 13 offer available...', des: 'Add and secure cards as per RBI guidelines' },
      { id: 'tab3', names: 'EMI', logos: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-gringotts/images/emi-header-08092023.svg', offer: '' },

      { id: 'tab4', names: 'Cash On Delivery', logos: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-gringotts/images/cash-icon.svg', offer: '', des: 'Pay Rs.3435 as advance balance amount as cash on delivery ' },
      { id: 'tab5', names: 'Have a _ Gift Cards', logos: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-gringotts/images/gift-card-logo-09082023.svg', offer: '', des: '' },

   ]

   /*  let initialState = {status:1}
   let [getDelivery,setDelivery] = useState(initialState)
   let ChangeData = (e)=>{
       let {name,value} = e.target
       setDelivery({...getDelivery, [name]: value})
   }    */

   let [getPaymentType, setPaymentType] = useState(1)


   /* Cart Price adding programming */


   let [getAmount, setAmount] = useState(0)
   let PromisesCharges = 26
   useEffect(() => {
      let Tot = 0
      Cart.filter((INR) => {
         Tot += ((INR.Price) * (INR.QTY))
      })
      setAmount(Tot + PromisesCharges)

      console.log(getAmount, 'place amount tot')
   }, [Cart])

   let [getLogin, setLogin] = useState(false)


   useEffect(() => {
      if (getLogin == true) {
         console.log(getLogin, 'login data')
      }
   }, [getLogin])

   let [getSuccess, setSuccess] = useState(false)

   let Route = useRouter()

   useEffect(() => {
      if (getSuccess == true) {
         console.log(getSuccess, 'success data')
         Route.push('/')
      }
   }, [getSuccess])

   let Placed_Order = (e) => {
      e.preventDefault()
      let obj = {
         getAddresses,
         getAmount,
         Cart,
         getLoginToken,
         getPaymentType
      }

      axios.post(`http://localhost:4444/websites/placed-order/payment-method`, obj,)
         .then((ress) => {
            if (ress.data.payment_type == 1) {
               if (!getLoginToken) {
                  setLogin(true)
                  console.log(ress.data)
                  setUser(finalRess.data)
                  Swal.fire({
                     title: "Payment Successfull!",
                     icon: "Order Placed success",
                     draggable: true
                  });
                  setSuccess(true)
               }
            }
            if (ress.data.payment_type == 2) {

               const options = {
                  key: 'rzp_test_RyH7DPR7OJhq1S',
                  amount: ress.data.order.amount,
                  currency: 'INR',
                  name: 'DECH-X',
                  description: 'DECH-X Provide Product',
                  order_id: ress.data.order.id,

                  handler: function (response) {

                     axios.post(
                        'http://localhost:4444/websites/placed-order/payment-verification',
                        {
                           razorpay_order_id: response.razorpay_order_id,
                           razorpay_payment_id: response.razorpay_payment_id,
                           razorpay_signature: response.razorpay_signature
                        }, 
                     )
                        .then((res) => {
                           setUser(res.data)
                           Swal.fire({
                              title: "Hey user!', 'You are the Rockstar! Payment Successfull",
                              icon: `success ${res.data.message}`,
                              draggable: true
                           });
                           console.log(res.data);
                        })
                        .catch((err) => {
                           Swal.fire({
                              title: " Payment failed try again ",
                              icon: `failed ${err.data.message}`,
                              draggable: true
                           });
                           console.log(err,'payment error ');
                        });
                  },

                  prefill: {
                     name: getUser[0]?.USERNAME,
                     email: getUser[0]?.EMAIL,
                     contact: getUser[0]?.PHONE
                  },

                  theme: {
                     color: '#fc8721cc'
                  }
               };

               const razorpay = new Razorpay(options);
               razorpay.open();
            }

         })

   }



   /* close */

   const ChangePayment_Method = {
      tab1: (
         <>

            <div>
               <p className='text-center'>tab1</p>
            </div>
         </>
      ),

      tab2: (
         <>

            <div>
               <p className='text-center'>tab2</p>
            </div>
         </>
      ),
      tab3: (
         <>

            <div>
               <p className='text-center'>tab3</p>
            </div>
         </>
      ),
      tab4: (
         <>

            <div>
               <div className='mt-[10px]  bg-white p-5 m-3'>
                  <form action="" onSubmit={Placed_Order}>
                     <div className='flex  justify-between items-center p-2'>
                        <div className='flex gap-2 items-center p-2'>
                           <input value={1} checked={getPaymentType == 1 ? true : ''} name='status' onChange={(e) => setPaymentType(e.target.value)} type="radio" />
                           <p>Casho On delivery</p>

                        </div>

                        <div className='flex gap-2 items-center p-2'>
                           <input value={2} checked={getPaymentType == 2 ? true : ''} name='status' onChange={(e) => setPaymentType(e.target.value)} type="radio" />
                           <p>Rozar Pay</p>

                        </div>

                     </div>
                     <button type='submit' className='bg-[#fa9e1d] text-white p-3 w-[300px] text-center mt-[30%]   table mx-auto  cursor-pointer'>Place Order</button>
                  </form>

                  {/*  <img src="https://x.razorpay.com/dist/assets/img/x-loader-sprite.png" alt="" /> */}
               </div>
            </div>
         </>
      ),
      tab5: (
         <>

            <div>
               <p className='text-center'>tab5</p>
            </div>
         </>
      ),
   }


   return (
      <div className='z-[9999]'>
         {getLogin == true ? <User /> : ''}
         <div className='bg-[#f3f3ff] p-4 mt-[10%] z-[-999]'>
            <div className='bg-[#fff] p-4 rounded mb-7 shadow-[0px_0px_10px_2px_#ccc]'>

               <div className='flex items-center gap-4'>
                  <Link href={'/Check-Out/place-order'}>
                     <FaArrowLeft />
                  </Link>
                  <h5 className='text-[18px] '>Complete Payment</h5>


               </div>

               <div className=' w-full grid grid-cols-[70%_auto]  mb-4 mt-3 z-[9999]'>

                  <div className='grid grid-cols-2 border-1   border-solid  border-[#ccc]'>

                     <div>

                        {Payment.map((items, index) => {
                           return (
                              <div className={`${getPayment == items.id ? 'bg-[#f5f5f5] border-l-3  border-solid border-[#177309]' : 'bg-[#fff]'}`}>
                                 <div className={`${getPayment == items.id ? 'flex gap-3 items-center  p-4 border-b-1 cursor-pointer border-solid border-[#ccc]' : 'flex gap-3 items-center p-4 border-b-1 border-solid cursor-pointer border-[#ccc]'}`} onClick={() => setPayment(items.id)}>

                                    <img src={items.logos} alt="" className='h-[30px] w-[30px]' />
                                    <div>
                                       <h5 className='text-[14px]  font-bold text-[#181818]'>{items.names}</h5>
                                       <p className='text-[14px] text-[#767676]'>{items.des}</p>
                                       <p className='text-[#279241] text-[14px] font-[500]'>{items.offer}</p>
                                    </div>


                                 </div>
                              </div>
                           )
                        })}



                     </div>



                     <div className='bg-[#f5f5f5]'>
                        {ChangePayment_Method[getPayment]}
                     </div>

                  </div>

                  <div className=' '>
                     <div className=' bg-[#f0f5ff] items-center p-4 rounded'>

                        {Cart.map((items, index) => {
                           return (
                              <>
                                 <div>
                                    <p className='text-[#2d2c2c]'>Product ( {Cart.length} items)</p>
                                    <div className='flex justify-between items-center '>
                                       <p className=''>Protect promise fee</p>
                                       <p>Rs.27.00/-</p>
                                    </div>
                                    <div className='flex justify-between text-[14px] border-b-1 border-solid border-[#ccc] p-3 text-[#2d2c2c]'>
                                       <div>


                                          <p className=''>{items.ProductName}</p>


                                       </div>
                                       <div>
                                          <p className=''>{items.QTY}*{items.Price} =  Rs.{(items.QTY) * (items.Price)}/-</p>

                                       </div>
                                    </div>
                                 </div>

                              </>

                           )
                        })}



                        <div className='flex item p-3 justify-between items-center text-[#12780d]'>
                           <h4>Total Amount</h4>
                           <h4>Rs.{getAmount}.00/-</h4>
                        </div>


                     </div>



                  </div>

               </div>

            </div>

         </div>
      </div>
   )
} 