import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { apiService } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

interface QueryForm {
  question: string;
}

const AskExpert = () => {
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<QueryForm>();
  const { user } = useAuth();

  const onSubmit = async (data: QueryForm) => {
    setLoading(true);
    try {
      await apiService.submitQuery({
        farmerName: user?.name || 'Anonymous',
        district: user?.district || 'Unknown',
        question: data.question,
      });
      setShowSuccessDialog(true);
      reset();
      toast.success('Query submitted successfully! 🎉');
    } catch (error) {
      toast.error('Failed to submit query');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="bg-gradient-primary p-4 rounded-2xl text-white w-fit mx-auto mb-4">
              <MessageSquare className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-3">
              Ask an Expert 🎤
            </h1>
            <p className="text-lg text-muted-foreground">
              Get answers from agricultural experts for your farming queries
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-dark shadow-large">
              <CardHeader>
                <CardTitle>Submit Your Query</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">
                  Our agricultural experts will review and respond to your question within 24-48 hours
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Your Name</Label>
                      <Input
                        value={user?.name || ''}
                        disabled
                        className="mt-2 h-12 text-base bg-muted"
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium">District</Label>
                      <Input
                        value={user?.district || ''}
                        disabled
                        className="mt-2 h-12 text-base bg-muted"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="question" className="text-sm font-medium">
                      Your Question
                    </Label>
                    <Textarea
                      id="question"
                      placeholder="Describe your agricultural query in detail. For example: What is the best irrigation method for wheat in clay soil?"
                      className="mt-2 min-h-[200px] text-base resize-none"
                      {...register('question', {
                        required: 'Please enter your question',
                        minLength: {
                          value: 20,
                          message: 'Question must be at least 20 characters',
                        },
                        maxLength: {
                          value: 1000,
                          message: 'Question must not exceed 1000 characters',
                        },
                      })}
                    />
                    {errors.question && (
                      <p className="text-sm text-destructive mt-1">{errors.question.message}</p>
                    )}
                  </div>

                  <div className="bg-accent/30 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">💡 Tips for Better Responses:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Be specific about your crop, soil type, and region</li>
                      <li>• Include details about the problem or issue you're facing</li>
                      <li>• Mention any practices you've already tried</li>
                      <li>• Ask one main question at a time for clearer answers</li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? (
                      'Submitting Query...'
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Submit Query to Expert
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <Card className="glass-dark">
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-1">How long does it take to get a response?</h4>
                    <p className="text-sm text-muted-foreground">
                      Typically within 24-48 hours. Urgent queries are prioritized.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-secondary pl-4">
                    <h4 className="font-semibold mb-1">Can I ask multiple questions?</h4>
                    <p className="text-sm text-muted-foreground">
                      Yes, but we recommend asking one main question per submission for better clarity.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-1">What types of questions can I ask?</h4>
                    <p className="text-sm text-muted-foreground">
                      Any agriculture-related queries: crop selection, pest control, soil management, irrigation, etc.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto bg-primary/20 p-4 rounded-full w-fit mb-4">
              <MessageSquare className="h-12 w-12 text-primary" />
            </div>
            <DialogTitle className="text-center text-2xl">Query Submitted Successfully! 🎉</DialogTitle>
            <DialogDescription className="text-center pt-4">
              Your query has been submitted to our agricultural experts. You will receive a detailed response
              within 24-48 hours at your registered contact details.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-4">
            <Button onClick={() => setShowSuccessDialog(false)} variant="hero">
              Got it!
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default AskExpert;
